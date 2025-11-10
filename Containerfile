# Use a small Python base image
FROM python:3.10-slim

# Set working directory inside the container
WORKDIR /app

# Copy dependency file first (for caching)
COPY requirements.txt .

# Install dependencies
RUN pip install --no-cache-dir -r requirements.txt

# Copy the rest of the project
COPY . .

# Expose Flask port
EXPOSE 8000

# Start the Flask app using Gunicorn (production-ready server)
CMD ["gunicorn", "--bind", "0.0.0.0:8000", "app:app"]
