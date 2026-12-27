# Sample FastAPI Backend (Dummy Demo App)
from fastapi import FastAPI

app = FastAPI()


class User:
    __tablename__ = "users"
    id: int
    email: str
    balance: float


@app.get("/api/v1/user")
def get_user():
    return {"id": 1, "email": "demo@example.com", "balance": 149.50}
