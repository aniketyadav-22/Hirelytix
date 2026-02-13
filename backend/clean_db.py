import os
import sys
sys.path.append(os.getcwd())

from sqlalchemy import text
from app.core.database import engine

def clean_db():
    print("Cleaning up users table...")
    with engine.connect() as connection:
        connection.execute(text("DROP TABLE IF EXISTS users"))
        connection.commit()
    print("Users table dropped. Please restart backend to recreate it properly.")

if __name__ == "__main__":
    clean_db()
