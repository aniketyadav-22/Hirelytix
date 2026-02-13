from app.services.job_data import JOB_LISTINGS
from app.utils.scoring import calculate_match_score


def match_jobs(skills: list[str]) -> list[dict]:
    """
    Matches extracted skills against job listings.
    """

    matches = []

    for job in JOB_LISTINGS:
        score = calculate_match_score(skills, job["required_skills"])

        matches.append({
            "job_title": job["title"],
            "match_score": score,
            "missing_skills": list(
                set(job["required_skills"]) - set(skills)
            )
        })

    # Sort by best match
    matches.sort(key=lambda x: x["match_score"], reverse=True)

    return matches
