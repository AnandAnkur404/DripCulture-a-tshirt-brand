from dotenv import load_dotenv
from pathlib import Path

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

import os
import logging
import uuid
import httpx
from datetime import datetime, timezone, timedelta
from typing import List, Optional
from fastapi import FastAPI, APIRouter, HTTPException, Request, Response, Header, Depends
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
from pydantic import BaseModel, EmailStr, Field

from emergentintegrations.payments.stripe.checkout import (
    StripeCheckout,
    CheckoutSessionResponse,
    CheckoutStatusResponse,
    CheckoutSessionRequest,
)

# ----- Setup -----
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI()
api_router = APIRouter(prefix="/api")

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

# Coupons table (server-side authoritative)
COUPONS = {
    "GENZ10": 10,
    "DROP20": 20,
    "LAUNCH50": 50,
}

# ----- Auth helpers -----
async def get_current_user(request: Request) -> dict:
    token = request.cookies.get("session_token")
    if not token:
        auth_header = request.headers.get("Authorization", "")
        if auth_header.startswith("Bearer "):
            token = auth_header[7:]
    if not token:
        raise HTTPException(status_code=401, detail="Not authenticated")
    session = await db.user_sessions.find_one({"session_token": token}, {"_id": 0})
    if not session:
        raise HTTPException(status_code=401, detail="Invalid session")
    exp = session["expires_at"]
    if isinstance(exp, str):
        exp = datetime.fromisoformat(exp)
    if exp.tzinfo is None:
        exp = exp.replace(tzinfo=timezone.utc)
    if exp < datetime.now(timezone.utc):
        raise HTTPException(status_code=401, detail="Session expired")
    user = await db.users.find_one({"user_id": session["user_id"]}, {"_id": 0})
    if not user:
        raise HTTPException(status_code=401, detail="User not found")
    return user


async def get_optional_user(request: Request) -> Optional[dict]:
    try:
        return await get_current_user(request)
    except HTTPException:
        return None


# ----- Models -----
class SessionResponse(BaseModel):
    user_id: str
    email: str
    name: str
    picture: Optional[str] = None


class ReviewCreate(BaseModel):
    product_id: str
    rating: int = Field(..., ge=1, le=5)
    comment: str = Field(..., min_length=1, max_length=1000)


class ReviewResponse(BaseModel):
    id: str
    product_id: str
    user_id: str
    user_name: str
    rating: int
    comment: str
    created_at: str


class CartItem(BaseModel):
    product_id: str
    name: str
    price: float
    quantity: int = Field(..., ge=1)
    size: str
    color: str
    image: Optional[str] = None


class CheckoutCreateRequest(BaseModel):
    items: List[CartItem]
    origin_url: str
    coupon: Optional[str] = None


class CheckoutCreateResponse(BaseModel):
    url: str
    session_id: str


class CheckoutStatusOut(BaseModel):
    status: str
    payment_status: str
    amount_total: float
    currency: str


class CouponValidate(BaseModel):
    code: str


class CouponResponse(BaseModel):
    code: str
    discount_percent: int


class NewsletterCreate(BaseModel):
    email: EmailStr


# ----- Auth Routes (Emergent Google) -----
@api_router.post("/auth/session", response_model=SessionResponse)
async def create_session(response: Response, x_session_id: str = Header(...)):
    """Exchange Emergent session_id for our session_token."""
    async with httpx.AsyncClient(timeout=15.0) as http:
        r = await http.get(
            "https://demobackend.emergentagent.com/auth/v1/env/oauth/session-data",
            headers={"X-Session-ID": x_session_id},
        )
    if r.status_code != 200:
        raise HTTPException(status_code=401, detail="Invalid session_id")
    data = r.json()
    email = data["email"].lower().strip()
    name = data.get("name") or email.split("@")[0]
    picture = data.get("picture")
    session_token = data["session_token"]

    # Upsert user
    existing = await db.users.find_one({"email": email}, {"_id": 0})
    if existing:
        user_id = existing["user_id"]
        await db.users.update_one(
            {"user_id": user_id},
            {"$set": {"name": name, "picture": picture, "last_login": datetime.now(timezone.utc).isoformat()}},
        )
    else:
        user_id = f"user_{uuid.uuid4().hex[:12]}"
        await db.users.insert_one({
            "user_id": user_id,
            "email": email,
            "name": name,
            "picture": picture,
            "created_at": datetime.now(timezone.utc).isoformat(),
        })

    # Save session
    await db.user_sessions.update_one(
        {"session_token": session_token},
        {"$set": {
            "session_token": session_token,
            "user_id": user_id,
            "expires_at": (datetime.now(timezone.utc) + timedelta(days=7)).isoformat(),
            "created_at": datetime.now(timezone.utc).isoformat(),
        }},
        upsert=True,
    )

    # Set httpOnly cookie
    response.set_cookie(
        key="session_token",
        value=session_token,
        max_age=7 * 24 * 60 * 60,
        httponly=True,
        secure=True,
        samesite="none",
        path="/",
    )
    return SessionResponse(user_id=user_id, email=email, name=name, picture=picture)


@api_router.get("/auth/me", response_model=SessionResponse)
async def me(current: dict = Depends(get_current_user)):
    return SessionResponse(
        user_id=current["user_id"],
        email=current["email"],
        name=current["name"],
        picture=current.get("picture"),
    )


@api_router.post("/auth/logout")
async def logout(request: Request, response: Response):
    token = request.cookies.get("session_token")
    if not token:
        auth_header = request.headers.get("Authorization", "")
        if auth_header.startswith("Bearer "):
            token = auth_header[7:]
    if token:
        await db.user_sessions.delete_one({"session_token": token})
    response.delete_cookie("session_token", path="/")
    return {"ok": True}


# ----- Reviews -----
@api_router.post("/reviews", response_model=ReviewResponse)
async def create_review(req: ReviewCreate, current: dict = Depends(get_current_user)):
    doc = {
        "id": str(uuid.uuid4()),
        "product_id": req.product_id,
        "user_id": current["user_id"],
        "user_name": current["name"],
        "rating": req.rating,
        "comment": req.comment,
        "created_at": datetime.now(timezone.utc).isoformat(),
    }
    await db.reviews.insert_one(doc.copy())
    return ReviewResponse(**doc)


@api_router.get("/reviews/{product_id}", response_model=List[ReviewResponse])
async def list_reviews(product_id: str):
    items = await db.reviews.find({"product_id": product_id}, {"_id": 0}).sort("created_at", -1).to_list(200)
    return [ReviewResponse(**i) for i in items]


# ----- Coupons -----
@api_router.post("/coupons/validate", response_model=CouponResponse)
async def validate_coupon(req: CouponValidate):
    code = req.code.upper().strip()
    if code not in COUPONS:
        raise HTTPException(status_code=404, detail="Invalid coupon code")
    return CouponResponse(code=code, discount_percent=COUPONS[code])


# ----- Newsletter -----
@api_router.post("/newsletter")
async def subscribe(req: NewsletterCreate):
    email = req.email.lower().strip()
    await db.newsletter.update_one(
        {"email": email},
        {"$set": {"email": email, "subscribed_at": datetime.now(timezone.utc).isoformat()}},
        upsert=True,
    )
    return {"ok": True, "email": email}


# ----- Stripe Checkout -----
@api_router.post("/checkout/session", response_model=CheckoutCreateResponse)
async def create_checkout_session(req: CheckoutCreateRequest, http_request: Request,
                                  current: Optional[dict] = Depends(get_optional_user)):
    if not req.items:
        raise HTTPException(status_code=400, detail="Cart is empty")

    subtotal = 0.0
    for it in req.items:
        if it.price <= 0 or it.quantity <= 0:
            raise HTTPException(status_code=400, detail="Invalid item price/qty")
        subtotal += float(it.price) * int(it.quantity)

    discount_percent = 0
    coupon_code = None
    if req.coupon:
        code = req.coupon.upper().strip()
        if code in COUPONS:
            discount_percent = COUPONS[code]
            coupon_code = code

    total = round(subtotal * (1 - discount_percent / 100), 2)
    if total < 0.5:
        raise HTTPException(status_code=400, detail="Order total too small")

    host_url = str(http_request.base_url).rstrip("/")
    webhook_url = f"{host_url}/api/webhook/stripe"
    stripe_checkout = StripeCheckout(api_key=os.environ["STRIPE_API_KEY"], webhook_url=webhook_url)

    success_url = f"{req.origin_url}/checkout/success?session_id={{CHECKOUT_SESSION_ID}}"
    cancel_url = f"{req.origin_url}/cart"

    user_email = current["email"] if current else "guest"

    metadata = {
        "user_email": user_email,
        "items_count": str(len(req.items)),
        "coupon": coupon_code or "",
        "discount_percent": str(discount_percent),
    }

    checkout_req = CheckoutSessionRequest(
        amount=float(total),
        currency="usd",
        success_url=success_url,
        cancel_url=cancel_url,
        metadata=metadata,
    )
    session: CheckoutSessionResponse = await stripe_checkout.create_checkout_session(checkout_req)

    await db.payment_transactions.insert_one({
        "id": str(uuid.uuid4()),
        "session_id": session.session_id,
        "user_email": user_email,
        "amount": total,
        "subtotal": round(subtotal, 2),
        "discount_percent": discount_percent,
        "coupon": coupon_code,
        "currency": "usd",
        "items": [it.model_dump() for it in req.items],
        "metadata": metadata,
        "status": "initiated",
        "payment_status": "pending",
        "created_at": datetime.now(timezone.utc).isoformat(),
    })

    return CheckoutCreateResponse(url=session.url, session_id=session.session_id)


@api_router.get("/checkout/status/{session_id}", response_model=CheckoutStatusOut)
async def get_checkout_status(session_id: str, http_request: Request):
    txn = await db.payment_transactions.find_one({"session_id": session_id}, {"_id": 0})
    if not txn:
        raise HTTPException(status_code=404, detail="Transaction not found")

    host_url = str(http_request.base_url).rstrip("/")
    webhook_url = f"{host_url}/api/webhook/stripe"
    stripe_checkout = StripeCheckout(api_key=os.environ["STRIPE_API_KEY"], webhook_url=webhook_url)

    try:
        status_resp: CheckoutStatusResponse = await stripe_checkout.get_checkout_status(session_id)
    except Exception as e:
        logger.warning(f"Stripe status lookup failed for {session_id}: {e}")
        return CheckoutStatusOut(
            status=txn.get("status", "pending"),
            payment_status=txn.get("payment_status", "pending"),
            amount_total=float(txn.get("amount", 0.0)),
            currency=txn.get("currency", "usd"),
        )

    if txn["payment_status"] != "paid" and status_resp.payment_status == "paid":
        await db.payment_transactions.update_one(
            {"session_id": session_id},
            {"$set": {
                "status": status_resp.status,
                "payment_status": status_resp.payment_status,
                "updated_at": datetime.now(timezone.utc).isoformat(),
            }},
        )
        await db.orders.insert_one({
            "id": str(uuid.uuid4()),
            "session_id": session_id,
            "user_email": txn.get("user_email", "guest"),
            "items": txn.get("items", []),
            "amount": txn.get("amount", 0),
            "currency": txn.get("currency", "usd"),
            "status": "paid",
            "created_at": datetime.now(timezone.utc).isoformat(),
        })
    else:
        await db.payment_transactions.update_one(
            {"session_id": session_id},
            {"$set": {
                "status": status_resp.status,
                "payment_status": status_resp.payment_status,
            }},
        )

    return CheckoutStatusOut(
        status=status_resp.status,
        payment_status=status_resp.payment_status,
        amount_total=status_resp.amount_total / 100.0,
        currency=status_resp.currency,
    )


@api_router.post("/webhook/stripe")
async def stripe_webhook(request: Request):
    body = await request.body()
    sig = request.headers.get("Stripe-Signature", "")
    host_url = str(request.base_url).rstrip("/")
    webhook_url = f"{host_url}/api/webhook/stripe"
    stripe_checkout = StripeCheckout(api_key=os.environ["STRIPE_API_KEY"], webhook_url=webhook_url)
    try:
        event = await stripe_checkout.handle_webhook(body, sig)
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))
    if event.session_id:
        await db.payment_transactions.update_one(
            {"session_id": event.session_id},
            {"$set": {
                "payment_status": event.payment_status,
                "webhook_event_id": event.event_id,
                "webhook_updated_at": datetime.now(timezone.utc).isoformat(),
            }},
        )
    return {"ok": True}


@api_router.get("/")
async def root():
    return {"message": "DripCulture.genZ API"}


@app.on_event("startup")
async def startup():
    await db.users.create_index("email", unique=True)
    await db.users.create_index("user_id", unique=True)
    await db.user_sessions.create_index("session_token", unique=True)
    await db.reviews.create_index("product_id")
    await db.payment_transactions.create_index("session_id", unique=True)
    await db.orders.create_index("session_id")
    await db.newsletter.create_index("email", unique=True)


@app.on_event("shutdown")
async def shutdown():
    client.close()


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)
