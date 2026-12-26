AI Powered Task Manager

A full-stack task management web application built with FastAPI and React + Vite. It combines secure user authentication with AI-driven task suggestions to help organize and streamline daily workflows.

Features

• User Authentication & Protected Routes: Secure registration, login, and token-based authorization (OAuth2) with protected dashboard routes on the frontend.
• Task Management (CRUD): Create, view, edit, and manage tasks with clean DTO validation and relational database persistence.
• AI Task Suggestions: Built-in AI service integration (ai_service.py & AISuggestions.jsx) to generate smart task recommendations.
• Decoupled Full-Stack Architecture: Modular FastAPI backend (routes, services, dtos, authentication) paired with a responsive React + Vite frontend.

Tech Stack

Backend:
• Python & FastAPI
• SQLAlchemy (ORM) & Pydantic (DTOs)
• JWT Authentication
• AI Service Integration
Frontend:
• React (Vite)
• Axios (API Client)
• React Router (Protected Routes)


Getting Started


Prerequisites

• Python 3.10+
• Node.js 18+

1. Clone the Repository

<!-- bash -->
git clone https://github.com/prasang-03/ai-task-manager.git
cd ai-task-manager


2. Backend Setup

<!-- bash -->
cd backend

# Create and activate a virtual environment
python -m venv env
source env/bin/activate  

# Install dependencies
pip install -r requirements.txt

# Create a .env file in the backend directory and add your environment variables
# Example:
# DATABASE_URL=sqlite:///./tasks.db
# SECRET_KEY=your_secret_key
# AI_API_KEY=your_ai_api_key

# Run the FastAPI server
uvicorn app.main:app --reload
Use code with caution.
The API will be available at http://localhost:8000 (interactive Swagger docs at http://localhost:8000/docs).

3. Frontend Setup

Open a new terminal window:
bash
cd frontend

# Install dependencies
npm install

# Start the Vite development server
npm run dev
The frontend will be available at http://localhost:5173