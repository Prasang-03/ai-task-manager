from passlib.context import CryptContext
from datetime import datetime ,timedelta
import jwt
import os
from dotenv import load_dotenv
from app.db import get_db
from fastapi import Depends
from sqlalchemy.orm import Session
from app.models import User

load_dotenv()

SECRET_KEY = os.getenv("SECRET_KEY")
ALGORITHM = os.getenv("ALGORITHM")
ACCESS_TOKEN_EXPIRE_MINUTES = 30



pwd_context=CryptContext(
    schemes=["bcrypt"],
    deprecated="auto"
)

def get_hash_password(password):
    return pwd_context.hash(password)

def verify_password(plain_password,hashed_password):
    return pwd_context.verify(plain_password,hashed_password)


def create_access_token(data:dict):
    to_encode=data.copy()
    expire=datetime.utcnow()+timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    to_encode.update({"exp":expire})
    

    TOKEN=jwt.encode(
        to_encode,
        SECRET_KEY,
        algorithm=ALGORITHM
    )
    return TOKEN


