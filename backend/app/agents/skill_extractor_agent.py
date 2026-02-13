from app.core.llm import get_llm

llm = get_llm()


def extract_skills(resume_text: str) -> list[str]:
    """
    Uses Groq LLM to extract technical skills from resume text.
    """

    prompt = f"""
    Extract ONLY technical skills from the resume below.
    Return a comma-separated list.
    Do NOT add explanations.

    Resume:
    {resume_text}
    """

    response = llm.invoke(prompt)
    skills = response.content.lower().split(",")

    return [skill.strip() for skill in skills if skill.strip()]
