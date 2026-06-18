import pandas as pd
import os

os.makedirs('data/processed', exist_ok=True)

df_skills = pd.DataFrame([
    {'skill': 'python', 'frequency': 15000},
    {'skill': 'sql', 'frequency': 12000},
    {'skill': 'aws', 'frequency': 10000},
    {'skill': 'react', 'frequency': 9500},
    {'skill': 'java', 'frequency': 8000},
    {'skill': 'docker', 'frequency': 7500},
])
df_skills.to_parquet('data/processed/top_skills.parquet')

df_salaries = pd.DataFrame([
    {'desired_role': 'Software Engineer', 'avg_salary': 120000},
    {'desired_role': 'Data Scientist', 'avg_salary': 125000},
    {'desired_role': 'Machine Learning Engineer', 'avg_salary': 135000},
])
df_salaries.to_parquet('data/processed/avg_salary.parquet')
print("Mock parquet data created.")
