import os
import random
import pandas as pd
from datasets import load_dataset

def main():
    os.makedirs("data", exist_ok=True)
    os.makedirs("data/processed", exist_ok=True)
    os.makedirs("spark", exist_ok=True)
    os.makedirs("ml", exist_ok=True)
    os.makedirs("backend", exist_ok=True)

    print("Downloading jobs dataset from HuggingFace...")
    # The dataset jacob-hugging-face/job-descriptions contains a train split
    dataset = load_dataset("jacob-hugging-face/job-descriptions", split="train")
    df_jobs = dataset.to_pandas()
    df_jobs.to_csv("data/jobs.csv", index=False)
    print(f"Saved {len(df_jobs)} jobs to data/jobs.csv")

    print("Generating synthetic candidates dataset...")
    skills_pool = [
        "Python", "Java", "C++", "React", "Node.js", "SQL", "AWS", "Docker", "Kubernetes",
        "Machine Learning", "Data Analysis", "Project Management", "Agile", "Scrum",
        "Communication", "Leadership", "Spark", "Scala", "Hadoop", "Tableau",
        "TensorFlow", "PyTorch", "GCP", "Azure", "CI/CD", "Git", "Linux",
        "HTML", "CSS", "JavaScript", "TypeScript", "Redux", "FastAPI", "Django", "Flask"
    ]
    roles_pool = [
        "Software Engineer", "Data Scientist", "Product Manager", "Data Analyst",
        "Machine Learning Engineer", "Frontend Developer", "Backend Developer",
        "DevOps Engineer", "Cloud Architect", "Full Stack Developer"
    ]

    candidates = []
    for i in range(1, 100001):
        num_skills = random.randint(3, 8)
        candidate_skills = random.sample(skills_pool, num_skills)
        years_exp = random.randint(0, 20)
        base_salary = 60000 + (years_exp * 5000)
        candidates.append({
            "candidate_id": i,
            "name": f"Candidate_{i}",
            "skills": ", ".join(candidate_skills),
            "years_exp": years_exp,
            "desired_role": random.choice(roles_pool),
            "expected_salary": base_salary + random.randint(-10000, 10000)
        })

    df_candidates = pd.DataFrame(candidates)
    df_candidates.to_csv("data/candidates.csv", index=False)
    print(f"Saved {len(df_candidates)} candidates to data/candidates.csv")

if __name__ == "__main__":
    main()
