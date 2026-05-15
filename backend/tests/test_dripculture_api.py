"""
DripCulture.genZ Backend API Tests
Tests: auth, reviews, coupons, newsletter, checkout.
Auth is Emergent Google OAuth — we seed a user_sessions doc directly in Mongo
and use it via Authorization: Bearer <token>.
"""
import os
import uuid
import asyncio
from datetime import datetime, timezone, timedelta

import pytest
import requests
from motor.motor_asyncio import AsyncIOMotorClient
from dotenv import load_dotenv
from pathlib import Path

load_dotenv(Path(__file__).resolve().parents[1] / ".env")

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "https://green-store-18.preview.emergentagent.com").rstrip("/")
API = f"{BASE_URL}/api"

MONGO_URL = os.environ["MONGO_URL"]
DB_NAME = os.environ["DB_NAME"]


# ----------------- Fixtures -----------------
@pytest.fixture(scope="session")
def loop():
    loop = asyncio.new_event_loop()
    yield loop
    loop.close()


@pytest.fixture(scope="session")
def seeded_user(loop):
    """Seed a user + user_sessions doc directly in mongo so we can call protected endpoints."""
    async def _seed():
        client = AsyncIOMotorClient(MONGO_URL)
        db = client[DB_NAME]
        user_id = f"user_test_{uuid.uuid4().hex[:8]}"
        email = f"TEST_{uuid.uuid4().hex[:8]}@example.com"
        session_token = f"testtok_{uuid.uuid4().hex}"
        await db.users.insert_one({
            "user_id": user_id,
            "email": email,
            "name": "TEST User",
            "picture": None,
            "created_at": datetime.now(timezone.utc).isoformat(),
        })
        await db.user_sessions.insert_one({
            "session_token": session_token,
            "user_id": user_id,
            "expires_at": (datetime.now(timezone.utc) + timedelta(days=1)).isoformat(),
            "created_at": datetime.now(timezone.utc).isoformat(),
        })
        client.close()
        return {"user_id": user_id, "email": email, "token": session_token}

    info = loop.run_until_complete(_seed())
    yield info

    async def _cleanup():
        client = AsyncIOMotorClient(MONGO_URL)
        db = client[DB_NAME]
        await db.users.delete_one({"user_id": info["user_id"]})
        await db.user_sessions.delete_one({"session_token": info["token"]})
        await db.reviews.delete_many({"user_id": info["user_id"]})
        await db.newsletter.delete_many({"email": {"$regex": "^test_"}})
        client.close()

    loop.run_until_complete(_cleanup())


@pytest.fixture
def auth_headers(seeded_user):
    return {"Authorization": f"Bearer {seeded_user['token']}"}


# ----------------- Root / health -----------------
def test_root_returns_dripculture_message():
    r = requests.get(f"{API}/")
    assert r.status_code == 200
    data = r.json()
    assert "DripCulture" in data["message"]


# ----------------- Coupons -----------------
class TestCoupons:
    def test_valid_genz10(self):
        r = requests.post(f"{API}/coupons/validate", json={"code": "GENZ10"})
        assert r.status_code == 200
        d = r.json()
        assert d["code"] == "GENZ10"
        assert d["discount_percent"] == 10

    def test_case_insensitive(self):
        r = requests.post(f"{API}/coupons/validate", json={"code": "genz10"})
        assert r.status_code == 200
        assert r.json()["discount_percent"] == 10

    def test_invalid_returns_404(self):
        r = requests.post(f"{API}/coupons/validate", json={"code": "FAKE"})
        assert r.status_code == 404


# ----------------- Newsletter -----------------
class TestNewsletter:
    def test_subscribe_and_upsert(self):
        email = f"test_{uuid.uuid4().hex[:8]}@example.com"
        r1 = requests.post(f"{API}/newsletter", json={"email": email})
        assert r1.status_code == 200
        assert r1.json()["ok"] is True
        # second call with same email should NOT error (upsert)
        r2 = requests.post(f"{API}/newsletter", json={"email": email})
        assert r2.status_code == 200
        assert r2.json()["email"] == email.lower()

    def test_invalid_email_rejected(self):
        r = requests.post(f"{API}/newsletter", json={"email": "not-an-email"})
        assert r.status_code == 422


# ----------------- Auth -----------------
class TestAuth:
    def test_session_requires_header(self):
        r = requests.post(f"{API}/auth/session")
        assert r.status_code == 422  # missing required header

    def test_session_invalid_session_id(self):
        r = requests.post(f"{API}/auth/session", headers={"X-Session-ID": "invalid_fake_id"})
        assert r.status_code == 401

    def test_me_unauthenticated_401(self):
        r = requests.get(f"{API}/auth/me")
        assert r.status_code == 401

    def test_me_authenticated_with_bearer(self, auth_headers, seeded_user):
        r = requests.get(f"{API}/auth/me", headers=auth_headers)
        assert r.status_code == 200
        d = r.json()
        assert d["user_id"] == seeded_user["user_id"]
        assert d["email"] == seeded_user["email"].lower()


# ----------------- Reviews -----------------
class TestReviews:
    def test_create_review_requires_auth(self):
        r = requests.post(f"{API}/reviews", json={"product_id": "m1", "rating": 5, "comment": "fire"})
        assert r.status_code == 401

    def test_create_and_list_review(self, auth_headers):
        product_id = f"test_prod_{uuid.uuid4().hex[:6]}"
        payload = {"product_id": product_id, "rating": 4, "comment": "Solid drop"}
        r = requests.post(f"{API}/reviews", json=payload, headers=auth_headers)
        assert r.status_code == 200
        d = r.json()
        assert d["product_id"] == product_id
        assert d["rating"] == 4
        assert d["comment"] == "Solid drop"
        assert "id" in d

        # GET to verify
        r2 = requests.get(f"{API}/reviews/{product_id}")
        assert r2.status_code == 200
        items = r2.json()
        assert len(items) >= 1
        assert any(it["id"] == d["id"] for it in items)

    def test_list_reviews_empty(self):
        r = requests.get(f"{API}/reviews/nonexistent_xyz_123")
        assert r.status_code == 200
        assert r.json() == []

    def test_invalid_rating_rejected(self, auth_headers):
        r = requests.post(f"{API}/reviews",
                          json={"product_id": "m1", "rating": 10, "comment": "x"},
                          headers=auth_headers)
        assert r.status_code == 422


# ----------------- Checkout -----------------
SAMPLE_ITEM = {
    "product_id": "m1",
    "name": "VOID/01 Oversized Tee",
    "price": 49,
    "quantity": 1,
    "size": "L",
    "color": "Jet Black",
}


class TestCheckout:
    def test_create_session_returns_stripe_url(self, loop):
        payload = {
            "items": [SAMPLE_ITEM],
            "origin_url": "https://green-store-18.preview.emergentagent.com",
        }
        r = requests.post(f"{API}/checkout/session", json=payload)
        assert r.status_code == 200, r.text
        d = r.json()
        assert "url" in d and d["url"].startswith("http")
        assert "session_id" in d and len(d["session_id"]) > 0

        # Verify payment_transactions doc was created with status=initiated
        async def _check():
            client = AsyncIOMotorClient(MONGO_URL)
            db = client[DB_NAME]
            txn = await db.payment_transactions.find_one({"session_id": d["session_id"]}, {"_id": 0})
            client.close()
            return txn
        txn = loop.run_until_complete(_check())
        assert txn is not None
        assert txn["status"] == "initiated"
        assert txn["payment_status"] == "pending"
        assert txn["amount"] == 49.0
        assert txn["discount_percent"] == 0

    def test_create_session_with_coupon_applies_discount(self, loop):
        payload = {
            "items": [SAMPLE_ITEM],
            "origin_url": "https://green-store-18.preview.emergentagent.com",
            "coupon": "GENZ10",
        }
        r = requests.post(f"{API}/checkout/session", json=payload)
        assert r.status_code == 200, r.text
        sid = r.json()["session_id"]

        async def _check():
            client = AsyncIOMotorClient(MONGO_URL)
            db = client[DB_NAME]
            txn = await db.payment_transactions.find_one({"session_id": sid}, {"_id": 0})
            client.close()
            return txn

        txn = loop.run_until_complete(_check())
        assert txn["discount_percent"] == 10
        assert txn["coupon"] == "GENZ10"
        assert txn["amount"] == round(49 * 0.9, 2)
        assert txn["subtotal"] == 49.0

    def test_create_session_empty_cart(self):
        payload = {"items": [], "origin_url": "https://green-store-18.preview.emergentagent.com"}
        r = requests.post(f"{API}/checkout/session", json=payload)
        assert r.status_code == 400

    def test_create_session_invalid_coupon_ignored(self, loop):
        payload = {
            "items": [SAMPLE_ITEM],
            "origin_url": "https://green-store-18.preview.emergentagent.com",
            "coupon": "NOPE",
        }
        r = requests.post(f"{API}/checkout/session", json=payload)
        assert r.status_code == 200
        sid = r.json()["session_id"]

        async def _check():
            client = AsyncIOMotorClient(MONGO_URL)
            db = client[DB_NAME]
            txn = await db.payment_transactions.find_one({"session_id": sid}, {"_id": 0})
            client.close()
            return txn

        txn = loop.run_until_complete(_check())
        assert txn["discount_percent"] == 0
        assert txn["amount"] == 49.0

    def test_status_404_for_unknown(self):
        r = requests.get(f"{API}/checkout/status/cs_does_not_exist_xyz")
        assert r.status_code == 404

    def test_status_graceful_on_stripe_error(self, loop):
        """Seed a payment_transactions doc with a bogus session_id;
        Stripe lookup will fail upstream but endpoint must return cached state, NOT 500."""
        bogus_sid = f"cs_test_bogus_{uuid.uuid4().hex[:12]}"

        async def _seed():
            client = AsyncIOMotorClient(MONGO_URL)
            db = client[DB_NAME]
            await db.payment_transactions.insert_one({
                "id": str(uuid.uuid4()),
                "session_id": bogus_sid,
                "user_email": "guest",
                "amount": 49.0,
                "subtotal": 49.0,
                "discount_percent": 0,
                "coupon": None,
                "currency": "usd",
                "items": [SAMPLE_ITEM],
                "metadata": {},
                "status": "initiated",
                "payment_status": "pending",
                "created_at": datetime.now(timezone.utc).isoformat(),
            })
            client.close()

        async def _cleanup():
            client = AsyncIOMotorClient(MONGO_URL)
            db = client[DB_NAME]
            await db.payment_transactions.delete_one({"session_id": bogus_sid})
            client.close()

        loop.run_until_complete(_seed())
        try:
            r = requests.get(f"{API}/checkout/status/{bogus_sid}")
            assert r.status_code == 200, f"Expected graceful 200, got {r.status_code}: {r.text}"
            d = r.json()
            assert d["status"] == "initiated"
            assert d["payment_status"] == "pending"
            assert d["amount_total"] == 49.0
            assert d["currency"] == "usd"
        finally:
            loop.run_until_complete(_cleanup())
