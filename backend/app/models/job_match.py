from sqlalchemy import Column, Integer, String, ForeignKey
from sqlalchemy.orm import relationship

from app.core.database import Base


class JobMatch(Base):
    __tablename__ = "job_matches"

    id = Column(Integer, primary_key=True, index=True)
    resume_id = Column(Integer, ForeignKey("resumes.id"), nullable=False)

    job_title = Column(String(255), nullable=False)
    match_score = Column(Integer, nullable=False)
    missing_skills = Column(String(255), nullable=True)


    resume = relationship("Resume", backref="job_matches")
