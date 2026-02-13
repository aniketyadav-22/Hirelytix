from fastapi import APIRouter
from app.agents.feedback_agent import generate_feedback

router = APIRouter()


@router.post("/")
def get_feedback(resume_text: str, target_role: str):
    feedback = generate_feedback(resume_text, target_role)

    return {
        "feedback": feedback
    }
