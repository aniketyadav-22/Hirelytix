from pydantic import BaseModel
from typing import List


class JobMatchResponse(BaseModel):
    job_title: str
    match_score: int
    missing_skills: List[str]
