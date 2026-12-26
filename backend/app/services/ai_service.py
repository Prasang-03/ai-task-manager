import os
from dotenv import load_dotenv
from langchain_groq import ChatGroq
from langchain_core.messages import HumanMessage,SystemMessage

load_dotenv()

llm=ChatGroq(
    model="llama-3.1-8b-instant",
    api_key=os.getenv("GROQ_API_KEY"))


def generate_tasks(goal:str):
    mesages=[   
        SystemMessage(content=""" You are an AI productivity assistant.

            Your job is to break goals into short,
            actionable todo tasks.

            Return only bullet-point tasks.
            Keep responses in one or two words."""),
        HumanMessage(content=f"goal:{goal}")
    ]

    response=llm.invoke(mesages)
    tasks=response.content.split("\n")

    return tasks