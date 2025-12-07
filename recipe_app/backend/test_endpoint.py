import requests
import json

# Test the endpoint with the exact same data that curl is sending
url = "http://localhost:8001/recipes/search"
headers = {
    "Content-Type": "application/json"
}
data = {
    "ingredients": ["tomato", "cheese"],
    "limit": 5
}

# Start the server in a separate process
import subprocess
import time
import os

# Change to backend directory
os.chdir("/Users/riturajpatel/Documents/Recipy Rcommendation System/recipe_app/backend")

# Start the server
server_process = subprocess.Popen([
    "python", "-m", "uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8001"
], stdout=subprocess.PIPE, stderr=subprocess.PIPE)

# Wait for server to start
time.sleep(3)

try:
    # Make the request
    response = requests.post(url, headers=headers, json=data)
    print(f"Status code: {response.status_code}")
    print(f"Response: {response.text}")
    
    # Check if we can get the health endpoint
    health_response = requests.get("http://localhost:8001/health")
    print(f"Health check: {health_response.text}")
finally:
    # Stop the server
    server_process.terminate()
    server_process.wait()