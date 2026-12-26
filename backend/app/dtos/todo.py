from pydantic import BaseModel,Field

class AddTodo(BaseModel):
    title:str 
    description:str

class TaskResponse(BaseModel):
    id: int
    title: str
    description:str=None

class TokenData(BaseModel):
    user_id:int

class GoalRequest(BaseModel):
    goal:str
