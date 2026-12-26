from fastapi.security import OAuth2PasswordBearer
from fastapi import Depends,HTTPException
from sqlalchemy.orm import Session
from app.db import get_db
import jwt
from jwt.exceptions import InvalidTokenError
from app.authentication.auth import ALGORITHM,SECRET_KEY
from app.models import User

oauth2_scheme=OAuth2PasswordBearer(tokenUrl="login")


def get_current_user(token:str=Depends(oauth2_scheme),db:Session=Depends(get_db)):
    credential_execption=HTTPException(401,"could not validat")
    try:
        
        payload=jwt.decode(
            token,
            SECRET_KEY,
            algorithms=[ALGORITHM]
        )
  
        user_id=payload.get("user_id")


        if user_id is None:
            raise credential_execption
        
    except InvalidTokenError:
        raise credential_execption
    
    user=db.query(User).filter(User.id==user_id).first()
        
    if user is None:
            raise credential_execption
        
    return user