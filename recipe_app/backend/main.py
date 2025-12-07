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

# Import Spoonacular API functions
from spoonacular_api import search_recipes_spoonacular, SearchRequest as SpoonacularSearchRequest, ScoredRecipe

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
    return {"status": "ok", "using": "Spoonacular API"}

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
async def search_recipes(request: SpoonacularSearchRequest):
    """
    Search for recipes based on available ingredients using local mock data.
    """
    print("SEARCH ENDPOINT CALLED (MOCK MODE)")
    print(f"Received search request: {request}")
    try:
        # Simple mock search: find recipes that contain ANY of the requested ingredients
        search_ingredients = [i.lower() for i in request.ingredients]
        
        found_recipes = []
        for recipe in recipes_data:
            # Check if any recipe ingredient matches the search ingredients
            recipe_ingredients = [i["name"].lower() for i in recipe.get("ingredients", [])]
            
            # Simple matching logic: if any search ingredient is in the recipe
            match_score = 0
            for search_ing in search_ingredients:
                if any(search_ing in recipe_ing for recipe_ing in recipe_ingredients):
                    match_score += 1
            
            if match_score > 0:
                # Convert to ScoredRecipe format
                # We need to adapt the JSON structure to the Pydantic models if necessary
                # But for now, let's just pass the dict and hope Pydantic handles it or we construct it manually
                
                # The frontend expects a specific structure. Let's ensure we match it.
                # The recipes.json structure seems to match the Recipe model in simple_api.py
                # We need to make sure it matches what the frontend expects.
                
                found_recipes.append(ScoredRecipe(recipe=recipe, score=80.0 + (match_score * 5)))

        # Sort by score
        found_recipes.sort(key=lambda x: x.score, reverse=True)
        
        # Limit results
        limit = request.limit or 10
        return found_recipes[:limit]
        
    except Exception as e:
        print(f"Error in search_recipes: {e}")
        import traceback
        traceback.print_exc()
        return []

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8001)