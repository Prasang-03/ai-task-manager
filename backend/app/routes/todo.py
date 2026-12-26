from fastapi import APIRouter,Depends,HTTPException
from app.dtos.todo import AddTodo,GoalRequest
from app.db import get_db
from sqlalchemy.orm import Session
from app.models import Tasks,User
from app.authentication.Oauth2 import get_current_user
from app.services.ai_service import generate_tasks
todo_router=APIRouter(prefix="/todos")


@todo_router.post("/add")
def add_todo(body:AddTodo,db:Session=Depends(get_db),current_user:User=Depends(get_current_user)):
    todo=body.model_dump()
    for k in todo:
        if len(todo[k])==0:
            raise HTTPException(404,"please enter the fields ")

    todo["user_id"]=current_user.id
    new_todo=Tasks(**todo)
    db.add(new_todo)
    db.commit()
    db.refresh(new_todo)
    return(
        {
            "msg":"task added",
            "task":new_todo
        }
    )

@todo_router.get("/tasks")
def get_task(db:Session=Depends(get_db),current_user:User=Depends(get_current_user)):
    Todo=db.query(Tasks).filter(Tasks.user_id==current_user.id).all()
    print("hello")
    return Todo



@todo_router.put("/update/{task_id}")
def update_task(task_id:int,body:AddTodo,db:Session=Depends(get_db),current_user:User=Depends(get_current_user)):
    todo=db.query(Tasks).filter(Tasks.id==task_id ,Tasks.user_id==current_user.id).first()
    update_task=body.model_dump()
    if not todo:
        raise HTTPException(
            status_code=404,
            detail="Task not found"
        )
    for k,v in update_task.items():
        setattr(todo,k,v)

    db.commit()
    db.refresh(todo)
    return(
        {"msg":"todo updated succefully",
         "updated todo":todo}
    )
    
@todo_router.delete("/delete/{id}")
def delete_todo(id:int,current_user:User=Depends(get_current_user),db:Session=Depends(get_db)):
    todo=db.query(Tasks).filter(Tasks.id==id,Tasks.user_id==current_user.id).first()

    if not todo:
         raise HTTPException(
            status_code=404,
            detail="Task not found"
        )
    db.delete(todo)
    db.commit()
    return({
        "msg":"task deleted",
        "deleted task":todo
    })


@todo_router.post("/ai")
def ai_task(body:GoalRequest,current_user:User=Depends(get_current_user)):
    tasks= generate_tasks(body.goal)
    return {
        "goal":body.goal,
        "tasks":tasks
    }


    


