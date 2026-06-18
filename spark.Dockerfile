FROM python:3.10-slim

# Install Java
RUN apt-get update && \
    apt-get install -y default-jre && \
    apt-get clean

WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY spark/ spark/

CMD ["python", "spark/pipeline.py"]
