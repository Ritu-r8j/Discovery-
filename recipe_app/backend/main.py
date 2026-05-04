from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel
from typing import List, Optional
import os
import json

# Load environment variables from .env file
from dotenv import load_dotenv
load_dotenv()

# Recipe source: TheMealDB (free, no API key, no rate limits)
from mealdb_api import search_recipes_mealdb, SearchRequest, ScoredRecipe

app = FastAPI(title="Recipe Recommendation API", version="1.0.0")

# CORS configuration - allow all origins in development
# In production, restrict to specific origins
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Restrict in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Serve frontend static files
frontend_path = os.path.join(os.path.dirname(__file__), "..", "frontend", "build")
if os.path.exists(frontend_path):
    app.mount("/app", StaticFiles(directory=frontend_path, html=True), name="frontend")

@app.get("/test")
def test_endpoint():
    return {"message": "Main server working"}

@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {"status": "ok", "using": "TheMealDB"}

# Load recipes from JSON file
recipes_data = []
data_path = os.path.join(os.path.dirname(__file__), "data", "recipes.json")
if os.path.exists(data_path):
    with open(data_path, "r") as f:
        recipes_data = json.load(f)
    print(f"Loaded {len(recipes_data)} recipes from {data_path}")
else:
    print(f"Warning: Data file not found at {data_path}")

@app.post("/recipes/search")
async def search_recipes(request: SearchRequest):
    """Search for recipes via TheMealDB."""
    print(f"SEARCH ENDPOINT CALLED — ingredients={request.ingredients} limit={request.limit}")
    try:
        scored = search_recipes_mealdb(
            ingredients=request.ingredients,
            limit=request.limit or 10,
            diet=request.diet,
            cuisine=request.cuisine,
            intolerances=request.intolerances,
            maxReadyTime=request.maxReadyTime,
            type=request.type,
        )
        print(f"TheMealDB returned {len(scored)} recipes")
        return scored
    except Exception as e:
        print(f"Error in search_recipes: {e}")
        import traceback
        traceback.print_exc()
        raise HTTPException(status_code=500, detail="Error searching for recipes")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8001)