import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { searchRecipes, SearchRequest, ScoredRecipe } from './api';

const C = {
  greenDark: '#5B6519',
  greenMid: '#B1C050',
  bg: '#f8f9fa',
};

const DIETS = ['', 'vegetarian', 'vegan', 'gluten free', 'ketogenic', 'paleo', 'pescetarian'];
const CUISINES = ['', 'italian', 'indian', 'mexican', 'chinese', 'japanese', 'thai', 'mediterranean', 'american', 'french'];
const MEAL_TYPES = ['', 'main course', 'side dish', 'dessert', 'appetizer', 'salad', 'breakfast', 'soup', 'snack', 'drink'];

const selectStyle: React.CSSProperties = {
  padding: '8px 12px',
  fontSize: 14,
  borderRadius: 20,
  border: `1.5px solid ${C.greenMid}`,
  backgroundColor: 'white',
  color: '#333',
  outline: 'none',
  cursor: 'pointer',
  textTransform: 'capitalize',
};

const RecipeResults: React.FC = () => {
  const [recipes, setRecipes] = useState<ScoredRecipe[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [diet, setDiet] = useState('');
  const [cuisine, setCuisine] = useState('');
  const [mealType, setMealType] = useState('');
  const [maxTime, setMaxTime] = useState<string>('');
  const navigate = useNavigate();

  const runSearch = useCallback(async (filters: Partial<SearchRequest> = {}) => {
    const ingredients = JSON.parse(localStorage.getItem('recipeIngredients') || '[]');
    if (ingredients.length === 0) {
      navigate('/');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const request: SearchRequest = { ingredients, limit: 10, ...filters };
      const results = await searchRecipes(request);
      localStorage.setItem('recipeResults', JSON.stringify(results));
      setRecipes(results);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to load recipes.';
      setError(message);
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  useEffect(() => {
    runSearch();
  }, [runSearch]);

  const applyFilters = () => {
    runSearch({
      diet: diet || undefined,
      cuisine: cuisine || undefined,
      type: mealType || undefined,
      maxReadyTime: maxTime ? Number(maxTime) : undefined,
    });
  };

  const clearFilters = () => {
    setDiet('');
    setCuisine('');
    setMealType('');
    setMaxTime('');
    runSearch();
  };

  const hasActiveFilters = diet || cuisine || mealType || maxTime;

  if (error) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100vh', backgroundColor: C.bg }}>
        <div style={{ padding: 20, backgroundColor: '#ffebee', borderRadius: 8, color: '#d32f2f', maxWidth: 500, textAlign: 'center' }}>
          <h2>Error</h2>
          <p>{error}</p>
          <button
            onClick={() => navigate('/')}
            style={{ marginTop: 15, backgroundColor: C.greenDark, color: 'white', border: 'none', borderRadius: 25, padding: '10px 20px', fontSize: 16, cursor: 'pointer', boxShadow: `0px 5px 10px 0px ${C.greenDark}33` }}
          >
            Go Back Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: C.bg, padding: 20 }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, padding: '20px 0' }}>
          <h1 style={{ color: '#333', margin: 0 }}>Recipe Results</h1>
          <button
            onClick={() => navigate('/')}
            style={{ backgroundColor: C.greenDark, color: 'white', border: 'none', borderRadius: 25, padding: '10px 20px', fontSize: 16, cursor: 'pointer', boxShadow: `0px 5px 10px 0px ${C.greenDark}33` }}
          >
            ← Back to Search
          </button>
        </div>

        {/* Filter bar */}
        <div style={{ backgroundColor: 'white', padding: 16, borderRadius: 15, boxShadow: '0 2px 6px rgba(0,0,0,0.05)', marginBottom: 24, display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
          <span style={{ fontWeight: 600, color: C.greenDark, marginRight: 4 }}>Filters:</span>

          <select value={diet} onChange={(e) => setDiet(e.target.value)} style={selectStyle}>
            <option value="">Any diet</option>
            {DIETS.filter(Boolean).map((d) => <option key={d} value={d}>{d}</option>)}
          </select>

          <select value={cuisine} onChange={(e) => setCuisine(e.target.value)} style={selectStyle}>
            <option value="">Any cuisine</option>
            {CUISINES.filter(Boolean).map((c) => <option key={c} value={c}>{c}</option>)}
          </select>

          <select value={mealType} onChange={(e) => setMealType(e.target.value)} style={selectStyle}>
            <option value="">Any meal</option>
            {MEAL_TYPES.filter(Boolean).map((m) => <option key={m} value={m}>{m}</option>)}
          </select>

          <input
            type="number"
            min={1}
            placeholder="Max time (min)"
            value={maxTime}
            onChange={(e) => setMaxTime(e.target.value)}
            style={{ ...selectStyle, width: 130, cursor: 'text', textTransform: 'none' } as React.CSSProperties}
          />

          <button
            onClick={applyFilters}
            disabled={loading}
            style={{ backgroundColor: C.greenDark, color: 'white', border: 'none', borderRadius: 20, padding: '8px 18px', fontSize: 14, fontWeight: 600, cursor: loading ? 'not-allowed' : 'pointer', boxShadow: `0px 3px 8px 0px ${C.greenDark}33`, opacity: loading ? 0.6 : 1 }}
          >
            Apply
          </button>
          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              disabled={loading}
              style={{ backgroundColor: 'transparent', color: C.greenDark, border: `1.5px solid ${C.greenMid}`, borderRadius: 20, padding: '8px 16px', fontSize: 14, cursor: loading ? 'not-allowed' : 'pointer' }}
            >
              Clear
            </button>
          )}
        </div>

        {loading ? (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: 60 }}>
            <div style={{ width: 50, height: 50, border: '5px solid #f3f3f3', borderTop: `5px solid ${C.greenMid}`, borderRadius: '50%', animation: 'spin 1s linear infinite', marginBottom: 20 }} />
            <p style={{ fontSize: 18, color: C.greenDark }}>Loading delicious recipes...</p>
            <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
          </div>
        ) : recipes.length === 0 ? (
          <div style={{ textAlign: 'center', padding: 40, backgroundColor: 'white', borderRadius: 15, boxShadow: '0 4px 8px rgba(0,0,0,0.1)' }}>
            <h2>No Recipes Found</h2>
            <p>{hasActiveFilters ? 'Try loosening your filters.' : 'Try searching with different ingredients.'}</p>
            {hasActiveFilters ? (
              <button
                onClick={clearFilters}
                style={{ marginTop: 15, backgroundColor: C.greenDark, color: 'white', border: 'none', borderRadius: 25, padding: '10px 20px', fontSize: 16, cursor: 'pointer', boxShadow: `0px 5px 10px 0px ${C.greenDark}33` }}
              >
                Clear Filters
              </button>
            ) : (
              <button
                onClick={() => navigate('/')}
                style={{ marginTop: 15, backgroundColor: C.greenDark, color: 'white', border: 'none', borderRadius: 25, padding: '10px 20px', fontSize: 16, cursor: 'pointer', boxShadow: `0px 5px 10px 0px ${C.greenDark}33` }}
              >
                Search Again
              </button>
            )}
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 25 }}>
            {recipes.map((scoredRecipe, index) => (
              <div
                key={index}
                onClick={() => navigate(`/recipe/${scoredRecipe.recipe.id}`)}
                style={{
                  border: '1px solid #ddd',
                  borderRadius: 15,
                  padding: 20,
                  textAlign: 'left',
                  boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
                  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                  backgroundColor: 'white',
                  cursor: 'pointer',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-5px)';
                  (e.currentTarget as HTMLDivElement).style.boxShadow = '0 6px 12px rgba(0,0,0,0.15)';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)';
                  (e.currentTarget as HTMLDivElement).style.boxShadow = '0 4px 8px rgba(0,0,0,0.1)';
                }}
              >
                {scoredRecipe.recipe.imageUrl && (
                  <img
                    src={scoredRecipe.recipe.imageUrl}
                    alt={scoredRecipe.recipe.title}
                    style={{ width: '100%', height: 200, objectFit: 'cover', borderRadius: 10, marginBottom: 15 }}
                  />
                )}
                <h2 style={{ margin: '0 0 10px 0', color: '#333', fontSize: 18 }}>{scoredRecipe.recipe.title}</h2>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                  <span style={{ backgroundColor: '#E8F5E9', padding: '4px 10px', borderRadius: 15, fontSize: 14, color: '#2E7D32' }}>
                    Score: {scoredRecipe.score.toFixed(1)}%
                  </span>
                  {scoredRecipe.recipe.timeMinutes && (
                    <span style={{ backgroundColor: '#FFF3E0', padding: '4px 10px', borderRadius: 15, fontSize: 14, color: '#EF6C00' }}>
                      {scoredRecipe.recipe.timeMinutes} min
                    </span>
                  )}
                </div>
                {scoredRecipe.recipe.servings && (
                  <p style={{ margin: '5px 0', color: '#666', fontSize: 14 }}>
                    <strong>Servings:</strong> {scoredRecipe.recipe.servings}
                  </p>
                )}
                {scoredRecipe.recipe.dietTags.length > 0 && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginTop: 10 }}>
                    {scoredRecipe.recipe.dietTags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        style={{ backgroundColor: '#E3F2FD', padding: '3px 8px', borderRadius: 10, fontSize: 12, color: '#1976D2' }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default RecipeResults;
