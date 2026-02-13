from fastapi import APIRouter
from app.services.job_data import JOB_LISTINGS
from app.utils.scoring import calculate_match_score

router = APIRouter()


@router.get("/")
def get_job_matches():
    matches = []

    for job in JOB_LISTINGS:
        score = calculate_match_score(job)
        matches.append({
            "job_title": job["title"],
            "match_score": score
        })

    return {
        "job_matches": matches
    }
