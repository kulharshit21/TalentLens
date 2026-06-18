# TalentLens

TalentLens is a distributed skill-gap and job-match analytics engine designed to process large-scale recruitment datasets. By leveraging PySpark for heavy ETL pipelines and a robust FastAPI backend equipped with a TF-IDF ML matcher, the application securely and efficiently computes candidate-job fit scores. The user experience is rounded out by a responsive React frontend that visualizes analytics and real-time matches.

## Architecture

```text
+---------------------+      +---------------------+      +---------------------+
|                     |      |                     |      |                     |
|  React + Redux      |      |  FastAPI Backend    |      |  Spark Pipeline     |
|  (Frontend)         |<---->|  (ML Matcher)       |<---->|  (ETL & Analytics)  |
|                     |      |                     |      |                     |
+---------------------+      +---------------------+      +---------------------+
          |                             |                             |
          v                             v                             v
+---------------------+      +---------------------+      +---------------------+
|  Recharts &         |      |  TF-IDF & Cosine    |      |  Parquet            |
|  Tailwind CSS       |      |  Similarity         |      |  Processed Data     |
+---------------------+      +---------------------+      +---------------------+
```

## Setup Instructions

1. **Install dependencies:**
   Ensure you have Python 3.10+, Node.js 18+, and Docker installed.
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: .\venv\Scripts\activate
   pip install -r requirements.txt
   ```

2. **Generate Data:**
   Run the data generation script to download the HuggingFace jobs dataset and generate a synthetic candidate dataset.
   ```bash
   python generate_data.py
   ```

3. **Run Spark Pipeline:**
   Run the PySpark ETL job to extract skills and compute basic analytics.
   ```bash
   python spark/pipeline.py
   ```

4. **Run using Docker Compose:**
   The easiest way to run the entire stack is with Docker Compose. This starts the FastAPI backend on port 8000 and the React frontend on port 3000.
   ```bash
   docker-compose up --build
   ```

Alternatively, you can run the services locally:
- **Backend:** `uvicorn backend.main:app --reload`
- **Frontend:** `cd frontend && npm start`

## Scale Metrics
Processes 100K+ candidate profiles, 50K job postings via distributed Spark pipeline.
