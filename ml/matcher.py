import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
import re
import time
import os

class Matcher:
    def __init__(self, jobs_path="data/jobs.csv"):
        self.jobs_path = jobs_path
        self.vectorizer = TfidfVectorizer(stop_words='english')
        self.df_jobs = None
        self.job_vectors = None
        self.is_ready = False

    def load_and_train(self):
        print("Loading jobs data for ML matcher...")
        if not os.path.exists(self.jobs_path):
            print(f"Warning: {self.jobs_path} not found. Matcher will be empty.")
            return

        # Load a subset to save memory and keep things fast for demonstration
        self.df_jobs = pd.read_csv(self.jobs_path).head(10000)
        
        # If the dataset has 'job_description', use it as the "job skills" representation
        if 'job_description' in self.df_jobs.columns:
            text_col = 'job_description'
        else:
            text_col = self.df_jobs.columns[1]
            
        # Fill NaNs
        self.df_jobs[text_col] = self.df_jobs[text_col].fillna("")
        
        print("Fitting TF-IDF vectorizer...")
        self.job_vectors = self.vectorizer.fit_transform(self.df_jobs[text_col])
        self.is_ready = True
        print("ML matcher is ready.")

    def match(self, candidate_skills: list, top_n=5):
        if not self.is_ready:
            return []
        
        start_time = time.time()
        
        # Vectorize candidate skills
        candidate_text = " ".join(candidate_skills)
        candidate_vector = self.vectorizer.transform([candidate_text])
        
        # Compute cosine similarity
        similarities = cosine_similarity(candidate_vector, self.job_vectors).flatten()
        
        # Get top N indices
        top_indices = similarities.argsort()[-top_n:][::-1]
        
        results = []
        for idx in top_indices:
            score = float(similarities[idx])
            job_row = self.df_jobs.iloc[idx]
            
            # Try to get a meaningful title
            title = job_row.get('position_title', f"Job #{idx}")
            if pd.isna(title):
                title = f"Job #{idx}"
                
            company = job_row.get('company_name', "Unknown Company")
            if pd.isna(company):
                company = "Unknown Company"
                
            results.append({
                "job_title": title,
                "company": company,
                "score": round(score, 4)
            })
            
        inference_time = (time.time() - start_time) * 1000
        print(f"Inference took {inference_time:.2f} ms")
        
        return results

# Singleton instance to be used by FastAPI
job_matcher = Matcher()
