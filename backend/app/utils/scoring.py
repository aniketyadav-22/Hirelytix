def calculate_match_score(
    candidate_skills: list[str],
    required_skills: list[str]
) -> int:
    """
    Calculates job match score based on skill overlap.
    Returns a percentage score (0–100).
    """

    if not required_skills:
        return 0

    candidate_set = set(candidate_skills)
    required_set = set(required_skills)

    matched = candidate_set.intersection(required_set)

    score = (len(matched) / len(required_set)) * 100
    return round(score)
