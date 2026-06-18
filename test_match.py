import requests
import time

def test_match():
    url = "http://localhost:8000/match"
    payload = {
        "candidate_skills": ["Python", "Machine Learning", "Data Analysis", "SQL"]
    }
    
    session = requests.Session()
    # Warmup
    session.post(url, json=payload)
    
    # Real test
    start_time = time.time()
    response = session.post(url, json=payload)
    end_time = time.time()
    
    if response.status_code == 200:
        duration = (end_time - start_time) * 1000
        print(f"Request successful. Client-side Network + Inference response time: {duration:.2f} ms")
        print("Matches found:")
        for match in response.json().get('matches', []):
            print(f"- {match['job_title']} at {match['company']} (Score: {match['score']})")
    else:
        print(f"Request failed with status code {response.status_code}")
        print(response.text)

if __name__ == "__main__":
    test_match()
