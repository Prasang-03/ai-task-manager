from fastapi import FastAPI
from app.db import base,engine
from app.routes.user import user_router
from app.routes.todo import todo_router
from fastapi.middleware.cors import CORSMiddleware

base.metadata.create_all(engine)

routes=[[user_router,todo_router]]
server = FastAPI()

server.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

server.include_router(user_router)
server.include_router(todo_router)


@server.get("/")
def home():
    return " welcome home sir"