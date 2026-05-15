"""Verdant Plant Store backend API tests."""
import os
import uuid
import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "https://green-store-18.preview.emergentagent.com").rstrip("/")
API = f"{BASE_URL}/api"

ADMIN_EMAIL = "admin@verdant.com"
ADMIN_PASSWORD = "admin123"


@pytest.fixture(scope="session")
def session():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


@pytest.fixture(scope="session")
def admin_token(session):
    r = session.post(f"{API}/auth/login", json={"email": ADMIN_EMAIL, "password": ADMIN_PASSWORD})
    assert r.status_code == 200, f"Admin login failed: {r.status_code} {r.text}"
    data = r.json()
    assert "token" in data and "user" in data
    return data["token"]


# ----- Root -----
def test_root(session):
    r = session.get(f"{API}/")
    assert r.status_code == 200
    assert "Verdant" in r.json().get("message", "")


# ----- Auth -----
def test_admin_login_and_cookie(session):
    r = session.post(f"{API}/auth/login", json={"email": ADMIN_EMAIL, "password": ADMIN_PASSWORD})
    assert r.status_code == 200
    body = r.json()
    assert body["user"]["email"] == ADMIN_EMAIL
    assert body["user"]["role"] == "admin"
    assert isinstance(body["token"], str) and len(body["token"]) > 10
    # cookie should be set
    assert "access_token" in r.cookies or any(c.name == "access_token" for c in session.cookies)


def test_login_invalid(session):
    r = session.post(f"{API}/auth/login", json={"email": ADMIN_EMAIL, "password": "wrongpass"})
    assert r.status_code == 401


def test_register_and_duplicate(session):
    email = f"TEST_user_{uuid.uuid4().hex[:8]}@verdant.com"
    payload = {"name": "Test User", "email": email, "password": "Test1234!"}
    r = session.post(f"{API}/auth/register", json=payload)
    assert r.status_code == 200, r.text
    data = r.json()
    assert data["email"] == email.lower()
    assert "id" in data and data["role"] == "user"

    # Duplicate
    r2 = session.post(f"{API}/auth/register", json=payload)
    assert r2.status_code == 400


def test_me_with_bearer(admin_token):
    r = requests.get(f"{API}/auth/me", headers={"Authorization": f"Bearer {admin_token}"})
    assert r.status_code == 200
    body = r.json()
    assert body["email"] == ADMIN_EMAIL
    assert body["role"] == "admin"


def test_me_no_auth():
    r = requests.get(f"{API}/auth/me")
    assert r.status_code == 401


# ----- Reviews -----
def test_reviews_requires_auth():
    r = requests.post(f"{API}/reviews", json={"product_id": "p1", "rating": 5, "comment": "ok"})
    assert r.status_code == 401


def test_create_and_list_review(admin_token):
    product_id = f"TEST_prod_{uuid.uuid4().hex[:6]}"
    headers = {"Authorization": f"Bearer {admin_token}", "Content-Type": "application/json"}
    payload = {"product_id": product_id, "rating": 4, "comment": "Great plant!"}
    r = requests.post(f"{API}/reviews", json=payload, headers=headers)
    assert r.status_code == 200, r.text
    rev = r.json()
    assert rev["product_id"] == product_id
    assert rev["rating"] == 4
    assert rev["comment"] == "Great plant!"
    assert rev["user_name"] == "Admin"
    assert "id" in rev and "created_at" in rev

    # List
    r2 = requests.get(f"{API}/reviews/{product_id}")
    assert r2.status_code == 200
    lst = r2.json()
    assert isinstance(lst, list) and len(lst) >= 1
    assert any(x["id"] == rev["id"] for x in lst)


# ----- Checkout -----
def test_checkout_session_create_and_status():
    items = [
        {"product_id": "p1", "name": "Monstera", "price": 29.99, "quantity": 2, "image": None},
        {"product_id": "p2", "name": "Snake Plant", "price": 19.5, "quantity": 1},
    ]
    payload = {"items": items, "origin_url": "https://example.com"}
    r = requests.post(f"{API}/checkout/session", json=payload)
    assert r.status_code == 200, r.text
    body = r.json()
    assert body["url"].startswith("http")
    assert "stripe" in body["url"].lower() or "checkout" in body["url"].lower()
    session_id = body["session_id"]
    assert session_id

    # Status
    r2 = requests.get(f"{API}/checkout/status/{session_id}")
    assert r2.status_code == 200, r2.text
    sbody = r2.json()
    assert "status" in sbody and "payment_status" in sbody
    assert sbody["currency"].lower() == "usd"


def test_checkout_empty_cart():
    r = requests.post(f"{API}/checkout/session", json={"items": [], "origin_url": "https://example.com"})
    assert r.status_code == 400


def test_checkout_status_unknown():
    r = requests.get(f"{API}/checkout/status/nonexistent_session_xyz")
    assert r.status_code == 404
