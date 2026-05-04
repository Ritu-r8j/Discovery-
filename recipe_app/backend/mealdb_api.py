"""
TheMealDB integration. Free, no API key, no rate limits.

Endpoint pattern: https://www.themealdb.com/api/json/v1/1/<endpoint>
The "1" in the path is the public test key everyone uses.
"""
import requests
from typing import List, Optional, Set, Dict
from fastapi import HTTPException
from pydantic import BaseModel


MEALDB_BASE = "https://www.themealdb.com/api/json/v1/1"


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
    diet: Optional[str] = None
    cuisine: Optional[str] = None
    intolerances: Optional[str] = None  # not supported by TheMealDB
    maxReadyTime: Optional[int] = None  # not supported by TheMealDB
    type: Optional[str] = None


# Filter our incoming meal-type values to TheMealDB's category names.
TYPE_TO_CATEGORY = {
    "side dish": "Side",
    "dessert": "Dessert",
    "appetizer": "Starter",
    "starter": "Starter",
    "breakfast": "Breakfast",
    "snack": "Miscellaneous",
    "main course": "Miscellaneous",
}

# Diet -> category. TheMealDB only has Vegan/Vegetarian.
DIET_TO_CATEGORY = {
    "vegan": "Vegan",
    "vegetarian": "Vegetarian",
}


def _norm_ingredient(s: str) -> str:
    return s.strip().lower().replace(" ", "_")


# Lazy-loaded canonical ingredient list (lowercase -> canonical name).
# TheMealDB's filter.php?i= is exact-match — "potato" misses, "Potatoes" hits.
_ingredient_map: Optional[Dict[str, str]] = None


def _load_ingredient_map() -> Dict[str, str]:
    global _ingredient_map
    if _ingredient_map is not None:
        return _ingredient_map
    try:
        r = requests.get(f"{MEALDB_BASE}/list.php", params={"i": "list"}, timeout=15)
        r.raise_for_status()
        meals = r.json().get("meals") or []
        m: Dict[str, str] = {}
        for entry in meals:
            name = (entry.get("strIngredient") or "").strip()
            if name:
                m[name.lower()] = name
        _ingredient_map = m
        print(f"MealDB: cached {len(m)} canonical ingredient names")
    except requests.exceptions.RequestException as e:
        print(f"MealDB: failed to load ingredient list: {e}")
        _ingredient_map = {}
    return _ingredient_map


def _resolve_ingredient(user_input: str) -> Optional[str]:
    """
    Map user-typed ingredient (e.g. 'potato', 'chicken breast') to TheMealDB's canonical
    spelling (e.g. 'Potatoes', 'Chicken Breast'). Returns None if unresolvable.
    """
    if not user_input:
        return None
    lookup = _load_ingredient_map()
    key = user_input.strip().lower()
    if key in lookup:
        return lookup[key]
    # Try plural/singular variants
    if key + "s" in lookup:
        return lookup[key + "s"]
    if key + "es" in lookup:
        return lookup[key + "es"]
    if key.endswith("s") and key[:-1] in lookup:
        return lookup[key[:-1]]
    if key.endswith("es") and key[:-2] in lookup:
        return lookup[key[:-2]]
    # Substring fallback: pick shortest match where user input appears
    matches = [v for k, v in lookup.items() if key in k or k in key]
    if matches:
        return min(matches, key=len)
    return None


def _ids_from_meals(payload: dict) -> Set[str]:
    meals = payload.get("meals")
    if not meals:
        return set()
    return {m["idMeal"] for m in meals if m.get("idMeal")}


def _filter_by(param: str, value: str) -> Set[str]:
    """Generic filter.php call. param is 'i' (ingredient), 'a' (area), or 'c' (category)."""
    try:
        r = requests.get(f"{MEALDB_BASE}/filter.php", params={param: value}, timeout=15)
        r.raise_for_status()
        return _ids_from_meals(r.json())
    except requests.exceptions.RequestException as e:
        print(f"MealDB filter.php?{param}={value} failed: {e}")
        return set()


def _lookup(meal_id: str) -> Optional[dict]:
    try:
        r = requests.get(f"{MEALDB_BASE}/lookup.php", params={"i": meal_id}, timeout=15)
        r.raise_for_status()
        meals = r.json().get("meals")
        return meals[0] if meals else None
    except requests.exceptions.RequestException as e:
        print(f"MealDB lookup.php?i={meal_id} failed: {e}")
        return None


def _parse_meal(m: dict) -> Recipe:
    """Map a TheMealDB meal object to our Recipe model."""
    ings: List[Ingredient] = []
    for i in range(1, 21):
        name = (m.get(f"strIngredient{i}") or "").strip()
        meas = (m.get(f"strMeasure{i}") or "").strip()
        if name:
            ings.append(Ingredient(name=name, unit=meas or None))

    instr = m.get("strInstructions") or ""
    steps: List[str] = []
    if instr:
        # Prefer newlines; fall back to ". " splitting if it's one giant block.
        parts = [p.strip() for p in instr.replace("\r\n", "\n").split("\n") if p.strip()]
        if len(parts) <= 1:
            parts = [p.strip().rstrip(".") for p in instr.split(". ") if p.strip()]
        steps = parts

    tags: List[str] = []
    if m.get("strTags"):
        tags = [t.strip() for t in m["strTags"].split(",") if t.strip()]

    keywords: List[str] = []
    if m.get("strCategory"):
        keywords.append(m["strCategory"])

    return Recipe(
        id=str(m["idMeal"]),
        title=m.get("strMeal", "Untitled"),
        cuisine=m.get("strArea") or None,
        difficulty="medium",
        timeMinutes=None,         # TheMealDB doesn't provide cooking time
        servings=None,            # TheMealDB doesn't provide servings
        dietTags=tags,
        ingredients=ings,
        steps=steps,
        nutritionPerServing=None, # TheMealDB doesn't provide nutrition
        keywords=keywords,
        imageUrl=m.get("strMealThumb"),
    )


def search_recipes_mealdb(
    ingredients: List[str],
    limit: int = 10,
    diet: Optional[str] = None,
    cuisine: Optional[str] = None,
    intolerances: Optional[str] = None,
    maxReadyTime: Optional[int] = None,
    type: Optional[str] = None,
) -> List[ScoredRecipe]:
    """
    Multi-ingredient search by intersecting filter.php results.

    Process:
      1) For each user ingredient: filter.php?i=<ing> -> set of meal IDs.
      2) Build a match-count map: how many user ingredients each meal contains.
      3) Apply cuisine/category/diet filters via intersection (when supported).
      4) Sort by match count desc, take top-N.
      5) lookup.php for each to get full details.
    """
    if not ingredients:
        return []

    # 1+2: count ingredient matches per meal id.
    match_counts: Dict[str, int] = {}
    matched_ingredients = 0
    for ing in ingredients:
        canonical = _resolve_ingredient(ing)
        if not canonical:
            print(f"MealDB: no canonical match for '{ing}', skipping")
            continue
        # filter.php expects underscore for spaces
        ids = _filter_by("i", canonical.replace(" ", "_"))
        if ids:
            matched_ingredients += 1
            for mid in ids:
                match_counts[mid] = match_counts.get(mid, 0) + 1
    print(
        f"MealDB: {len(match_counts)} candidate meals from "
        f"{matched_ingredients}/{len(ingredients)} resolvable ingredient(s)"
    )

    if not match_counts:
        return []

    candidates = set(match_counts.keys())

    # 3: optional filters
    if cuisine:
        area_ids = _filter_by("a", cuisine.title())
        if area_ids:
            candidates &= area_ids
        else:
            print(f"MealDB: no meals for area={cuisine}, ignoring cuisine filter")

    if type:
        cat = TYPE_TO_CATEGORY.get(type.lower())
        if cat:
            cat_ids = _filter_by("c", cat)
            if cat_ids:
                candidates &= cat_ids

    if diet:
        cat = DIET_TO_CATEGORY.get(diet.lower())
        if cat:
            cat_ids = _filter_by("c", cat)
            if cat_ids:
                candidates &= cat_ids
        else:
            print(f"MealDB: diet '{diet}' not supported (only vegan/vegetarian); ignoring")

    if maxReadyTime:
        print("MealDB: maxReadyTime not supported, ignoring")
    if intolerances:
        print("MealDB: intolerances not supported, ignoring")

    if not candidates:
        return []

    # 4: rank by match count, take top-N
    ranked = sorted(candidates, key=lambda mid: match_counts.get(mid, 0), reverse=True)[:limit]
    print(f"MealDB: looking up {len(ranked)} top recipes")

    # 5: lookup full details
    results: List[ScoredRecipe] = []
    total_ings = len(ingredients)
    for mid in ranked:
        meal = _lookup(mid)
        if not meal:
            continue
        recipe = _parse_meal(meal)
        score = round((match_counts[mid] / total_ings) * 100, 1) if total_ings else 0.0
        results.append(ScoredRecipe(recipe=recipe, score=score))

    return results
