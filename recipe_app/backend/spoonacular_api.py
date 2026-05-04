import os
import json
import requests
from typing import List, Optional
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Get API key from environment variables
SPOONACULAR_API_KEY = os.getenv("SPOONACULAR_API_KEY")

# Pydantic models
class Ingredient(BaseModel):
    name: str
    quantity: Optional[float] = None
    unit: Optional[str] = None

class Nutrition(BaseModel):
    kcal: Optional[int] = None
    protein: Optional[int] = None
    carbs: Optional[int] = None
    fat: Optional[int] = None

class Recipe(BaseModel):
    id: str
    title: str
    cuisine: Optional[str] = None
    difficulty: Optional[str] = "medium"
    timeMinutes: Optional[int] = None
    servings: Optional[int] = None
    dietTags: List[str] = []
    ingredients: List[Ingredient] = []
    steps: List[str] = []
    nutritionPerServing: Optional[Nutrition] = None
    keywords: List[str] = []
    imageUrl: Optional[str] = None

class ScoredRecipe(BaseModel):
    recipe: Recipe
    score: float

class SearchRequest(BaseModel):
    ingredients: List[str]
    limit: Optional[int] = 10
    diet: Optional[str] = None           # e.g. "vegetarian", "vegan", "gluten free", "ketogenic"
    cuisine: Optional[str] = None        # e.g. "italian", "indian", "mexican"
    intolerances: Optional[str] = None   # comma list, e.g. "dairy,peanut"
    maxReadyTime: Optional[int] = None   # minutes
    type: Optional[str] = None           # e.g. "main course", "dessert", "breakfast"


def _parse_recipe(detail_data: dict) -> Recipe:
    """Map a Spoonacular recipe payload (with addRecipeInformation+addRecipeNutrition) to our Recipe model."""
    steps: List[str] = []
    if detail_data.get("analyzedInstructions"):
        steps = [s["step"] for s in detail_data["analyzedInstructions"][0].get("steps", [])]

    nutrition = None
    if detail_data.get("nutrition") and detail_data["nutrition"].get("nutrients"):
        nutrients = detail_data["nutrition"]["nutrients"]
        def _n(name: str):
            v = next((n["amount"] for n in nutrients if n["name"] == name), None)
            return int(v) if v is not None else None
        nutrition = Nutrition(
            kcal=_n("Calories"),
            protein=_n("Protein"),
            carbs=_n("Carbohydrates"),
            fat=_n("Fat"),
        )

    cuisines = detail_data.get("cuisines") or []
    return Recipe(
        id=str(detail_data["id"]),
        title=detail_data["title"],
        cuisine=cuisines[0] if cuisines else None,
        difficulty="medium",
        timeMinutes=detail_data.get("readyInMinutes"),
        servings=detail_data.get("servings"),
        dietTags=detail_data.get("diets", []),
        ingredients=[
            Ingredient(
                name=i["name"],
                quantity=i.get("amount"),
                unit=i.get("unit", ""),
            )
            for i in detail_data.get("extendedIngredients", [])
        ],
        steps=steps,
        nutritionPerServing=nutrition,
        keywords=detail_data.get("dishTypes", []),
        imageUrl=detail_data.get("image"),
    )


def search_recipes_spoonacular(
    ingredients: List[str],
    limit: int = 10,
    diet: Optional[str] = None,
    cuisine: Optional[str] = None,
    intolerances: Optional[str] = None,
    maxReadyTime: Optional[int] = None,
    type: Optional[str] = None,
) -> List[Recipe]:
    """
    Two-step search via Spoonacular:
      1) complexSearch -> ranked list of IDs (supports filters)
      2) informationBulk -> full details (instructions, ingredients, nutrition) in ONE call

    Total: 2 HTTP calls regardless of result count.
    """
    if not SPOONACULAR_API_KEY:
        raise HTTPException(status_code=500, detail="Spoonacular API key not configured")

    search_params = {
        "includeIngredients": ",".join(ingredients),
        "number": limit,
        "sort": "max-used-ingredients",
        "ignorePantry": "true",
        "apiKey": SPOONACULAR_API_KEY,
    }
    if diet:
        search_params["diet"] = diet
    if cuisine:
        search_params["cuisine"] = cuisine
    if intolerances:
        search_params["intolerances"] = intolerances
    if maxReadyTime:
        search_params["maxReadyTime"] = maxReadyTime
    if type:
        search_params["type"] = type

    safe = {k: ("***" if k == "apiKey" else v) for k, v in search_params.items()}
    print(f"Spoonacular complexSearch params: {safe}")

    try:
        search_resp = requests.get(
            "https://api.spoonacular.com/recipes/complexSearch",
            params=search_params,
            timeout=20,
        )
        search_resp.raise_for_status()
        results = search_resp.json().get("results", [])
        ids = [str(r["id"]) for r in results if "id" in r]
        print(f"complexSearch matched {len(ids)} recipes")

        if not ids:
            return []

        bulk_resp = requests.get(
            "https://api.spoonacular.com/recipes/informationBulk",
            params={
                "ids": ",".join(ids),
                "includeNutrition": "true",
                "apiKey": SPOONACULAR_API_KEY,
            },
            timeout=30,
        )
        bulk_resp.raise_for_status()
        details = bulk_resp.json()
        print(f"informationBulk returned {len(details)} recipes")
        return [_parse_recipe(d) for d in details]

    except requests.exceptions.HTTPError as e:
        status = e.response.status_code if e.response is not None else None
        if status == 402:
            print("Spoonacular quota exhausted (402 Payment Required)")
            raise HTTPException(
                status_code=429,
                detail="Spoonacular daily free-tier quota reached (150 points). Resets at 00:00 UTC, or use a different API key.",
            )
        if status == 401:
            raise HTTPException(status_code=401, detail="Spoonacular API key is invalid or unauthorized.")
        print(f"Spoonacular HTTP error {status}: {e}")
        raise HTTPException(status_code=503, detail=f"Spoonacular returned HTTP {status}.")
    except requests.exceptions.RequestException as e:
        print(f"Network error when calling Spoonacular: {e}")
        raise HTTPException(status_code=503, detail="Error connecting to recipe service.")
    except Exception as e:
        print(f"Error searching recipes with Spoonacular: {e}")
        raise HTTPException(status_code=500, detail="Error searching for recipes.")

# Create FastAPI app
app = FastAPI(title="Recipe Recommendation API", version="1.0.0")

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health")
def health_check():
    """Health check endpoint"""
    return {"status": "ok", "using": "Spoonacular API"}

@app.post("/recipes/search", response_model=List[ScoredRecipe])
def search_recipes_endpoint(request: SearchRequest):
    """Search for recipes based on ingredients"""
    print(f"Received search request for ingredients: {request.ingredients}")
    
    if not request.ingredients:
        raise HTTPException(status_code=400, detail="At least one ingredient is required")
    
    try:
        # Get recipes from Spoonacular
        recipes = search_recipes_spoonacular(request.ingredients, request.limit or 10)
        print(f"Found {len(recipes)} recipes from Spoonacular")
        
        # Format as scored recipes (giving them all a score of 90 since they match)
        scored_recipes = [
            ScoredRecipe(recipe=recipe, score=90.0) 
            for recipe in recipes
        ]
        
        return scored_recipes
    except HTTPException:
        raise
    except Exception as e:
        print(f"Error in search_recipes_endpoint: {e}")
        raise HTTPException(status_code=500, detail="Error searching for recipes")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8001)