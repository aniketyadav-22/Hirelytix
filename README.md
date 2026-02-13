# Hirelytix - AI-Powered Job Matching Platform

<p align="center">
  <img src="assets/dashboard_screenshot.png" alt="Hirelytix Dashboard" width="48%" />
  <img src="assets/analysis_screenshot.png" alt="Analysis Result" width="48%" />
  <br>
  <em>AI-Powered Resume Analysis & Job Matching</em>
</p>

Hirelytix is an intelligent recruitment platform that leverages AI to bridge the gap between job seekers and their dream roles. By analyzing resumes and job descriptions using advanced Large Language Models (LLMs), Hirelytix provides actionable insights, skill gap analysis, and precise job matching.

## 🚀 Key Features

- **Smart Resume Parsing**: Automatically extracts key skills, experience, and education from PDF resumes.
- **AI-Powered Job Matching**: Uses semantic search and LLM analysis to match candidates with the most relevant job openings.
- **Skill Gap Analysis**: Identifies missing skills for specific roles and suggests improvements.
- **Actionable Feedback**: Provides detailed, AI-generated feedback on how to improve your resume for target roles.
- **Modern User Interface**: A responsive and intuitive dashboard built with React and TailwindCSS.

## 🤖 Multi-Agent Architecture

Hirelytix utilizes a sophisticated **LangGraph-based multi-agent workflow** to orchestrate the resume analysis pipeline. This system breaks down complex tasks into specialized agents that work sequentially to deliver comprehensive results:

1.  **Resume Parser Agent** 📄
    -   Responsible for ingesting raw resume text (from PDF uploads).
    -   Extracts structured information such as contact details, education history, and work experience.
    -   Standardizes the data for downstream processing.

2.  **Skill Extractor Agent** 🧠
    -   Analyzes the parsed resume content to identify technical skills, soft skills, and tools.
    -   Categorizes skills to enable precise matching against job requirements.

3.  **Job Matcher Agent** 🎯
    -   Takes the extracted skills and candidate profile.
    -   Performs semantic matching against the database of available job openings (using vector embeddings or keyword matching).
    -   Ranks jobs based on relevance and skill overlap.

4.  **Feedback Agent** ✍️
    -   Reviews the resume content in the context of target roles.
    -   Generates personalized, actionable feedback to help the candidate improve their resume.
    -   Highlights missing keywords and suggests structural improvements.

The agents collaborate in a directed graph (DAG), passing state information (resume text, parsed data, skills, matches) from one node to the next, ensuring a seamless and intelligent analysis process.

## 🛠️ Technology Stack

### Backend
- **Framework**: FastAPI (Python)
- **Database**: MySQL (via SQLAlchemy ORM)
- **AI/ML**: LangChain, LangGraph, Groq (Llama 3), HuggingFace
- **Data Processing**: Pandas, NumPy, PyPDF
- **Authentication**: JWT (JSON Web Tokens)

### Frontend
- **Framework**: React (Vite)
- **Styling**: TailwindCSS
- **Animations**: Framer Motion
- **State Management**: React Hooks
- **API Client**: Axios

## 📂 Project Structure

```bash
Hirelytix/
├── backend/                 # Backend API (FastAPI)
│   ├── app/
│   │   ├── api/             # API Routes (auth, resume, jobs, etc.)
│   │   ├── agents/          # AI Agents (Parser, Scanner, Matcher)
│   │   ├── core/            # Core configurations (DB, security, LLM)
│   │   ├── graph/           # LangGraph workflow definitions
│   │   ├── models/          # Database models (SQLAlchemy)
│   │   └── main.py          # Application entry point
│   ├── requirements.txt     # Python dependencies
│   └── .env                 # Environment variables
│
└── frontend/                # Frontend Application (React)
    ├── src/
    │   ├── api/             # API integration (Axios client)
    │   ├── components/      # Reusable UI components
    │   ├── pages/           # Application pages (Dashboard, Login, etc.)
    │   ├── types/           # TypeScript interfaces
    │   └── App.tsx          # Main React component
    ├── tailwind.config.js   # Tailwind configuration
    └── package.json         # Frontend dependencies
```

## ⚡ Getting Started

### Prerequisites
- Python 3.9+
- Node.js 16+
- MySQL Database

### 1. Backend Setup

Navigate to the backend directory:
```bash
cd backend
```

Create a virtual environment and activate it:
```bash
python -m venv venv
# Windows:
.\venv\Scripts\activate
# Mac/Linux:
source venv/bin/activate
```

Install dependencies:
```bash
pip install -r requirements.txt
```

Set up environment variables in a `.env` file:
```env
DATABASE_URL=mysql+pymysql://user:password@localhost/hirelytix_db
GROQ_API_KEY=your_groq_api_key
SECRET_KEY=your_secret_key
```

Run the server:
```bash
uvicorn app.main:app --reload
```

### 2. Frontend Setup

Navigate to the frontend directory:
```bash
cd frontend
```

Install dependencies:
```bash
npm install
```

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.
