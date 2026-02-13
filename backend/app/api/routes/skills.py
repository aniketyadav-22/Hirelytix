from fastapi import APIRouter

router = APIRouter()


@router.get("/")
def get_skills():
    """
    Placeholder endpoint.
    In production, this would fetch skills from MySQL.
    """
    return {
        "skills": [
            "python",
            "fastapi",
            "mysql",
            "langgraph"
        ]
    }
