import time
from pyspark.sql import SparkSession
from pyspark.sql.functions import col, explode, split, lower, trim, avg, count, desc, udf
from pyspark.sql.types import ArrayType, StringType
import re

def extract_skills(text):
    if not text:
        return []
    skills_pool = [
        "python", "java", "c++", "react", "node.js", "sql", "aws", "docker", "kubernetes",
        "machine learning", "data analysis", "project management", "agile", "scrum",
        "communication", "leadership", "spark", "scala", "hadoop", "tableau",
        "tensorflow", "pytorch", "gcp", "azure", "ci/cd", "git", "linux",
        "html", "css", "javascript", "typescript", "redux", "fastapi", "django", "flask",
        "c#", "ruby", "php", "go", "rust", "nosql", "mongodb", "postgresql", "mysql"
    ]
    text_lower = text.lower()
    found_skills = []
    for skill in skills_pool:
        if re.search(r'\b' + re.escape(skill) + r'\b', text_lower):
            found_skills.append(skill)
    return found_skills

def main():
    start_time = time.time()

    spark = SparkSession.builder \
        .appName("TalentLens Pipeline") \
        .master("local[*]") \
        .getOrCreate()

    print("Loading data...")
    df_jobs = spark.read.csv("data/jobs.csv", header=True, multiLine=True, escape='"')
    df_candidates = spark.read.csv("data/candidates.csv", header=True, inferSchema=True)

    jobs_count = df_jobs.count()
    candidates_count = df_candidates.count()
    total_records = jobs_count + candidates_count

    print(f"Total records processed: {total_records} (Jobs: {jobs_count}, Candidates: {candidates_count})")

    # Extract skills from job postings
    extract_skills_udf = udf(extract_skills, ArrayType(StringType()))
    # Some datasets might use 'job_description' or 'description'. 
    # For jacob-hugging-face/job-descriptions, the text is in 'job_description'
    if "job_description" in df_jobs.columns:
        desc_col = "job_description"
    else:
        desc_col = df_jobs.columns[1] # fallback to second column

    df_jobs_with_skills = df_jobs.withColumn("skills_array", extract_skills_udf(col(desc_col)))
    
    # Compute skill frequency distribution
    df_skills_exploded = df_jobs_with_skills.select(explode(col("skills_array")).alias("skill"))
    df_skill_freq = df_skills_exploded.groupBy("skill").agg(count("*").alias("frequency")).orderBy(desc("frequency"))

    # Top 50 most demanded skills
    df_top_50_skills = df_skill_freq.limit(50)
    
    print("Top 10 skills:")
    df_top_50_skills.show(10, truncate=False)

    # Save to parquet
    df_top_50_skills.write.mode("overwrite").parquet("data/processed/top_skills.parquet")

    # Candidates: calculate avg salary by role
    if "desired_role" in df_candidates.columns and "expected_salary" in df_candidates.columns:
        df_avg_salary = df_candidates.groupBy("desired_role").agg(avg("expected_salary").alias("avg_salary")).orderBy(desc("avg_salary"))
        df_avg_salary.write.mode("overwrite").parquet("data/processed/avg_salary.parquet")
    else:
        print("Required columns for avg salary not found in candidates dataset.")

    processing_time = time.time() - start_time
    print(f"Processing time: {processing_time:.2f} seconds")

    spark.stop()

if __name__ == "__main__":
    main()
