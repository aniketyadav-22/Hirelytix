from fastapi import FastAPI, Request
from fastapi.responses import JSONResponse
from fastapi.middleware.cors import CORSMiddleware

from app.api.routes import resume, skills, jobs, feedback, auth
from app.core.database import Base, engine


Base.metadata.create_all(bind=engine)


app = FastAPI(
    title="Hirelytix API",
    description="AI-powered Resume Reviewer & Job Matcher",
    version="1.0.0",
)


app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],   # In production, restrict this
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


app.include_router(resume.router, prefix="/api/resume", tags=["Resume"])
app.include_router(skills.router, prefix="/api/skills", tags=["Skills"])
app.include_router(jobs.router, prefix="/api/jobs", tags=["Jobs"])
app.include_router(feedback.router, prefix="/api/feedback", tags=["Feedback"])
app.include_router(auth.router, prefix="/api/auth", tags=["Auth"])



@app.get("/")
def health_check():
    return {
        "status": "ok",
        "message": "Hirelytix backend is running 🚀"
    }


@app.exception_handler(Exception)
async def global_exception_handler(request: Request, exc: Exception):
    print(f"Global exception: {exc}")
    return JSONResponse(
        status_code=500,
        content={"detail": str(exc)},
    )

