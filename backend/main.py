from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import pandas as pd
import os
import sys

# Add parent directory to path so we can import ml.matcher
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from ml.matcher import job_matcher

app = FastAPI(title="TalentLens API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class MatchRequest(BaseModel):
    candidate_skills: list[str]

@app.on_event("startup")
async def startup_event():
    # Load ML matcher data into memory
    job_matcher.load_and_train()

@app.get("/skills/top")
async def get_top_skills():
    path = "data/processed/top_skills.parquet"
    if not os.path.exists(path):
        raise HTTPException(status_code=404, detail="Data not found. Have you run the Spark pipeline?")
    
    df = pd.read_parquet(path)
    # df has columns: skill, frequency
    return df.to_dict(orient="records")

@app.get("/analytics/salary")
async def get_salary_analytics():
    path = "data/processed/avg_salary.parquet"
    if not os.path.exists(path):
        raise HTTPException(status_code=404, detail="Data not found. Have you run the Spark pipeline?")
    
    df = pd.read_parquet(path)
    # df has columns: desired_role, avg_salary
    return df.to_dict(orient="records")

@app.post("/match")
async def match_candidate(request: MatchRequest):
    if not request.candidate_skills:
        raise HTTPException(status_code=400, detail="candidate_skills cannot be empty")
        
    matches = job_matcher.match(request.candidate_skills, top_n=5)
    return {"matches": matches}
