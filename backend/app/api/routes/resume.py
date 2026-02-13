from fastapi import APIRouter, UploadFile, File, Depends, HTTPException
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.services.pdf_parser import extract_text
from app.graph.hirelytix_graph import run_hirelytix_pipeline

router = APIRouter()


@router.post("/upload")
def upload_resume(
    file: UploadFile = File(...),
    db: Session = Depends(get_db)
):
    if not file.filename.endswith(".pdf"):
        raise HTTPException(status_code=400, detail="Only PDF files are allowed")

    # 1. Extract text from PDF
    resume_text = extract_text(file.file)

    # 2. Run LangGraph pipeline (agents)
    result = run_hirelytix_pipeline(resume_text)

    return {
        "message": "Resume processed successfully",
        "data": result
    }
