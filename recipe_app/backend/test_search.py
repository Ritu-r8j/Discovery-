import sys
import os

# Add the backend directory to the path
sys.path.insert(0, '/Users/riturajpatel/Documents/Recipy Rcommendation System/recipe_app/backend')

# Import the app and test function
from main import app
from spoonacular_api import SearchRequest

# Create a test request
request = SearchRequest(ingredients=['tomato', 'cheese'], limit=5)

# Test the search function
import asyncio

# Create an async function to test
async def test_search():
    try:
        # Import the search function
        from main import search_recipes
        result = await search_recipes(request)
        print(f"Result: {result}")
        return result
    except Exception as e:
        print(f"Error: {e}")
        import traceback
        traceback.print_exc()
        return None

# Run the test
if __name__ == "__main__":
    asyncio.run(test_search())