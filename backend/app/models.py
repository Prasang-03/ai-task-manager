from app.db import base
from sqlalchemy import Column,Integer,String,ForeignKey

class User(base):
    __tablename__='users'

    id=Column(Integer,primary_key=True)
    username=Column(String,unique=True,nullable=False)
    email=Column(String,unique=True,nullable=False)
    password=Column(String,nullable=False)


class Tasks(base):
    __tablename__="tasks"
    id=Column(Integer,primary_key=True)
    user_id=Column(Integer,ForeignKey(User.id))
    title = Column(String)
    description = Column(String)



           


