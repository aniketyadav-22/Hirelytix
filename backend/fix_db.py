import os
import sys
# Add the current directory to sys.path
sys.path.append(os.getcwd())

from sqlalchemy import text
from app.core.database import engine

def check_schema():
    with engine.connect() as connection:
        # Check if users table exists and has hashed_password column
        result = connection.execute(text("SHOW COLUMNS FROM users LIKE 'hashed_password'"))
        column = result.fetchone()
        if column:
            print("Column 'hashed_password' exists.")
        else:
            print("Column 'hashed_password' DOES NOT exist.")
            # Drop table to recreate it
            print("Dropping users table to recreate schema...")
            connection.execute(text("DROP TABLE IF EXISTS users"))
            print("Users table dropped. Please restart backend to recreate it.")

if __name__ == "__main__":
    check_schema()
