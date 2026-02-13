from app.utils.text_cleaner import clean_text


def parse_resume(resume_text: str) -> dict:
    """
    Parses raw resume text into a structured format.
    (Lightweight parsing – no LLM needed here)
    """

    cleaned_text = clean_text(resume_text)

    return {
        "raw_text": resume_text,
        "cleaned_text": cleaned_text,
        "length": len(cleaned_text.split())
    }
