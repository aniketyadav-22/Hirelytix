from langgraph.graph import StateGraph, END
from typing import TypedDict, List

from app.agents.resume_parser_agent import parse_resume
from app.agents.skill_extractor_agent import extract_skills
from app.agents.job_matcher_agent import match_jobs
from app.agents.feedback_agent import generate_feedback


class HirelytixState(TypedDict):
    resume_text: str
    parsed_resume: dict
    skills: List[str]
    job_matches: List[dict]
    feedback: List[str]


graph = StateGraph(HirelytixState)


def resume_parser_node(state: HirelytixState):
    parsed = parse_resume(state["resume_text"])
    return {"parsed_resume": parsed}


def skill_extractor_node(state: HirelytixState):
    skills = extract_skills(state["parsed_resume"]["cleaned_text"])
    return {"skills": skills}


def job_matcher_node(state: HirelytixState):
    matches = match_jobs(state["skills"])
    return {"job_matches": matches}


def feedback_node(state: HirelytixState):
    feedback = generate_feedback(
        resume_text=state["parsed_resume"]["cleaned_text"],
        target_role="Software Engineer"
    )
    return {"feedback": feedback}



graph.add_node("resume_parser", resume_parser_node)
graph.add_node("skill_extractor", skill_extractor_node)
graph.add_node("job_matcher", job_matcher_node)
graph.add_node("feedback", feedback_node)


graph.set_entry_point("resume_parser")

graph.add_edge("resume_parser", "skill_extractor")
graph.add_edge("skill_extractor", "job_matcher")
graph.add_edge("job_matcher", "feedback")
graph.add_edge("feedback", END)



hirelytix_app = graph.compile()

def run_hirelytix_pipeline(resume_text: str) -> dict:
    """
    Runs the full Hirelytix LangGraph pipeline.
    """
    final_state = hirelytix_app.invoke(
        {"resume_text": resume_text}
    )

    return {
        "skills": final_state["skills"],
        "job_matches": final_state["job_matches"],
        "feedback": final_state["feedback"]
    }
