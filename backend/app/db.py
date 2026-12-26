from sqlalchemy import create_engine
from sqlalchemy.orm import declarative_base,sessionmaker

url="postgresql+psycopg2://postgres:DB_password1234@localhost:5432/task_manager"

base=declarative_base()

engine=create_engine(url)

local_session=sessionmaker(bind=engine)

def get_db():
    db=local_session()
    try:
        yield db
    finally:
        db.close()
