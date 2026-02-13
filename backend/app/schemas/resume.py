from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime


class ResumeCreate(BaseModel):
    """
    Schema used internally when creating a resume record.
    """
    raw_text: str
    cleaned_text: str
    user_id: Optional[int] = None


class ResumeResponse(BaseModel):
    """
    Schema returned to frontend after processing a resume.
    """
    id: int
    skills: List[str]
    job_matches: List[dict]
    feedback: List[str]
    created_at: datetime

    class Config:
        orm_mode = True
