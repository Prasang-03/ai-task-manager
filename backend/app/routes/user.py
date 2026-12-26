from fastapi import APIRouter,Depends,HTTPException
from app.db import get_db
from app.dtos.user import UserCreate,UserLogin
from sqlalchemy.orm import Session
from app.models import User
from app.authentication.auth import get_hash_password,verify_password,create_access_token

user_router=APIRouter()

@user_router.post("/register")
def add_user(user:UserCreate,db:Session=Depends(get_db)):
    user=user.model_dump()

    existing_user=db.query(User).filter(User.email==user["email"]).first()

    if existing_user:
        raise HTTPException(status_code=400,detail="Email already registerd")
    
    user["password"]=get_hash_password(user["password"])
    new_user=User(**user)

    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    return(
        {"msg":"user succesfully added",
         "user":new_user}
    )


@user_router.post("/login")
def user_login(user:UserLogin,db:Session=Depends(get_db)):
    db_user=db.query(User).filter(User.username==user.username).first()
    if not db_user:
        raise HTTPException(status_code=401,detail="User not found? Please signup")
    
    if not verify_password(user.password,db_user.password):
        raise HTTPException(status_code=401,detail="invalid password")
    user=user.model_dump()
    user["user_id"]=db_user.id
    
    token=create_access_token(data=user)
    
    return {
        "access_token": token,
        "token_type": "bearer"
    }


@user_router.delete("/delete_user/{user_id}")
def delete_user(user_id:int,db:Session=Depends(get_db)):
    user=db.query(User).filter(User.id==user_id).first()
    if not user:
        raise HTTPException(404,"user not found")
    db.delete(user)
    db.commit()
    return({
        "msg":"user deletd succsefully",
        "details":user
    })

