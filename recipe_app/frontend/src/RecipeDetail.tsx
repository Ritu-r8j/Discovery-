import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Recipe, ScoredRecipe } from './api';

const COLORS = {
  greenDark: '#5B6519',
  greenMid: '#B1C050',
  pink: '#FD62A3',
  pinkDark: '#992254',
  bg: '#f8f9fa',
  card: '#ffffff',
  text: '#333',
  muted: '#666',
  border: '#eee',
  scoreBg: '#E8F5E9',
  scoreText: '#2E7D32',
  timeBg: '#FFF3E0',
  timeText: '#EF6C00',
  dietBg: '#E3F2FD',
  dietText: '#1976D2',
};

const pill = (bg: string, color: string): React.CSSProperties => ({
  backgroundColor: bg,
  color,
  padding: '4px 12px',
  borderRadius: '15px',
  fontSize: '14px',
  fontWeight: 500,
});

const RecipeDetail: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [score, setScore] = useState<number | null>(null);

  useEffect(() => {
    const cached = localStorage.getItem('recipeResults');
    if (!cached) {
      navigate('/recipes');
      return;
    }
    try {
      const list: ScoredRecipe[] = JSON.parse(cached);
      const found = list.find((r) => r.recipe.id === id);
      if (!found) {
        navigate('/recipes');
        return;
      }
      setRecipe(found.recipe);
      setScore(found.score);
    } catch {
      navigate('/recipes');
    }
  }, [id, navigate]);

  if (!recipe) return null;

  const nutrition = recipe.nutritionPerServing;

  return (
    <div style={{ minHeight: '100vh', backgroundColor: COLORS.bg, padding: '24px' }}>
      <div style={{ maxWidth: 1000, margin: '0 auto' }}>
        <button
          onClick={() => navigate('/recipes')}
          style={{
            backgroundColor: COLORS.greenDark,
            color: 'white',
            border: 'none',
            borderRadius: '25px',
            padding: '10px 20px',
            fontSize: '15px',
            cursor: 'pointer',
            boxShadow: `0px 5px 10px 0px ${COLORS.greenDark}33`,
            marginBottom: '20px',
          }}
        >
          ← Back to Results
        </button>

        <div
          style={{
            backgroundColor: COLORS.card,
            borderRadius: '20px',
            overflow: 'hidden',
            boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
          }}
        >
          {recipe.imageUrl && (
            <img
              src={recipe.imageUrl}
              alt={recipe.title}
              style={{ width: '100%', height: 360, objectFit: 'cover' }}
            />
          )}

          <div style={{ padding: '28px' }}>
            <h1 style={{ margin: 0, color: COLORS.text, fontSize: 32 }}>{recipe.title}</h1>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 14 }}>
              {score !== null && (
                <span style={pill(COLORS.scoreBg, COLORS.scoreText)}>
                  Match: {score.toFixed(0)}%
                </span>
              )}
              {recipe.timeMinutes !== undefined && recipe.timeMinutes !== null && (
                <span style={pill(COLORS.timeBg, COLORS.timeText)}>
                  ⏱ {recipe.timeMinutes} min
                </span>
              )}
              {recipe.servings !== undefined && recipe.servings !== null && (
                <span style={pill('#F3E5F5', '#7B1FA2')}>🍽 {recipe.servings} servings</span>
              )}
              {recipe.cuisine && (
                <span style={pill('#FFF8E1', '#F57F17')}>{recipe.cuisine}</span>
              )}
              {recipe.dietTags.map((t) => (
                <span key={t} style={pill(COLORS.dietBg, COLORS.dietText)}>
                  {t}
                </span>
              ))}
            </div>

            {nutrition && (
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(4, 1fr)',
                  gap: 12,
                  marginTop: 24,
                  padding: 16,
                  backgroundColor: '#FAFBF5',
                  borderRadius: 12,
                  border: `1px solid ${COLORS.greenMid}33`,
                }}
              >
                {[
                  { label: 'Calories', value: nutrition.kcal, unit: 'kcal' },
                  { label: 'Protein', value: nutrition.protein, unit: 'g' },
                  { label: 'Carbs', value: nutrition.carbs, unit: 'g' },
                  { label: 'Fat', value: nutrition.fat, unit: 'g' },
                ].map((n) => (
                  <div key={n.label} style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: 12, color: COLORS.muted, marginBottom: 4 }}>
                      {n.label}
                    </div>
                    <div style={{ fontSize: 22, fontWeight: 600, color: COLORS.greenDark }}>
                      {n.value ?? '—'}
                    </div>
                    <div style={{ fontSize: 11, color: COLORS.muted }}>{n.unit}</div>
                  </div>
                ))}
              </div>
            )}

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1.6fr)',
                gap: 28,
                marginTop: 28,
              }}
            >
              <div>
                <h2 style={{ color: COLORS.greenDark, fontSize: 20, marginTop: 0 }}>
                  Ingredients
                </h2>
                {recipe.ingredients.length === 0 ? (
                  <p style={{ color: COLORS.muted }}>No ingredients listed.</p>
                ) : (
                  <ul style={{ paddingLeft: 18, margin: 0, color: COLORS.text, lineHeight: 1.7 }}>
                    {recipe.ingredients.map((ing, i) => (
                      <li key={i}>
                        {ing.quantity != null && (
                          <strong>
                            {ing.quantity} {ing.unit ?? ''}{' '}
                          </strong>
                        )}
                        {ing.name}
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div>
                <h2 style={{ color: COLORS.greenDark, fontSize: 20, marginTop: 0 }}>
                  How to make it
                </h2>
                {recipe.steps.length === 0 ? (
                  <p style={{ color: COLORS.muted }}>
                    No instructions provided for this recipe.
                  </p>
                ) : (
                  <ol style={{ paddingLeft: 0, margin: 0, listStyle: 'none' }}>
                    {recipe.steps.map((s, i) => (
                      <li
                        key={i}
                        style={{
                          display: 'flex',
                          gap: 14,
                          marginBottom: 14,
                          color: COLORS.text,
                          lineHeight: 1.6,
                        }}
                      >
                        <span
                          style={{
                            flexShrink: 0,
                            width: 28,
                            height: 28,
                            borderRadius: '50%',
                            backgroundColor: COLORS.greenDark,
                            color: 'white',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: 13,
                            fontWeight: 600,
                          }}
                        >
                          {i + 1}
                        </span>
                        <span>{s}</span>
                      </li>
                    ))}
                  </ol>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecipeDetail;
