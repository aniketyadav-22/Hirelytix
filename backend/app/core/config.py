import os
from dotenv import load_dotenv

load_dotenv()

class Settings:
    # App
    APP_NAME: str = "Hirelytix"
    ENVIRONMENT: str = os.getenv("ENVIRONMENT", "development")

    # Database
    DATABASE_URL: str = os.getenv("DATABASE_URL")

    # Groq
    GROQ_API_KEY: str = os.getenv("GROQ_API_KEY")

    # CORS
    ALLOWED_ORIGINS: list[str] = ["*"]  


settings = Settings()
