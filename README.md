# TalentLens 🎯

TalentLens is a distributed skill-gap and job-match analytics engine designed to help professionals find their perfect roles using AI. It ingests thousands of job descriptions, processes them using PySpark, and provides a blazing-fast ML-powered matching engine through a modern, glassmorphic UI.

## 🌟 Features
- **AI-Powered Matching Engine:** Utilizes TF-IDF and Cosine Similarity to compare candidate skills against parsed job descriptions in under 100ms.
- **Data Pipeline:** A PySpark ETL pipeline that cleans and processes raw CSV data containing thousands of job listings.
- **Premium Analytics Dashboard:** A React + Redux Toolkit frontend featuring framer-motion animations, responsive glassmorphic design, and Recharts with SVG gradients.
- **Dockerized Architecture:** Fully containerized setup for Backend, Frontend, and Spark jobs ensuring reproducible environments.
- **FastAPI Backend:** High-performance asynchronous backend providing endpoints for matching and analytics.

## 🛠️ Technology Stack
- **Frontend:** React 19, Redux Toolkit, Tailwind CSS v3, Framer Motion, Recharts, Lucide React
- **Backend:** Python, FastAPI, Uvicorn
- **Machine Learning:** scikit-learn (TF-IDF, Cosine Similarity)
- **Big Data / ETL:** PySpark
- **Deployment:** Docker, Docker Compose

## 🚀 Getting Started

### Prerequisites
- Docker & Docker Compose
- Node.js (v18+)
- Python (3.9+)

### Local Development Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/kulharshit21/TalentLens.git
   cd TalentLens
   ```

2. **Backend Setup:**
   ```bash
   python -m venv venv
   source venv/Scripts/activate  # On Windows
   pip install -r backend/requirements.txt # Make sure to install FastAPI, scikit-learn, etc.
   uvicorn backend.main:app --reload --host 0.0.0.0 --port 8000
   ```

3. **Frontend Setup:**
   ```bash
   cd frontend
   npm install --legacy-peer-deps
   npm start
   ```

### Running with Docker
You can easily spin up the entire application stack using Docker Compose:
```bash
docker-compose up --build
```
- **Frontend:** `http://localhost:3000`
- **Backend API Docs:** `http://localhost:8000/docs`

## 🧠 Architecture
1. **Data Ingestion:** Spark reads raw job descriptions and extracts keywords.
2. **ML Model:** The `matcher.py` script vectorizes the text using TF-IDF and exposes a trained model.
3. **API Layer:** FastAPI serves the model in memory. When a user sends skills, it transforms the query and computes cosine similarity against all jobs.
4. **Presentation:** The React app queries the `/match` endpoint and visualizes the results with animated score rings.

## 📄 License
This project is open-source and available under the MIT License.
