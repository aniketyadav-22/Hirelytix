from app.core.llm import get_llm

llm = get_llm()


def generate_feedback(resume_text: str, target_role: str) -> list[str]:
    """
    Generates actionable resume improvement tips.
    """

    prompt = f"""
    You are a professional recruiter.

    Review this resume for a {target_role} role.
    Give exactly 3 short, actionable improvement tips.
    Use bullet points.

    Resume:
    {resume_text}
    """

    response = llm.invoke(prompt)

    # Split bullet points into list
    feedback = response.content.split("\n")
    return [f.strip("- ").strip() for f in feedback if f.strip()]
