import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchRecipes, deleteRecipe } from '../store/recipeReducer';
import RecipeForm from './RecipeForm';

const CATEGORY_EMOJI = {
  Italian: '🍝',
  Breakfast: '🥞',
  Dinner: '🍛',
  Lunch: '🥗',
  Dessert: '🍰',
  Snack: '🫙',
  Default: '🍽️',
};

const DIET_BADGE = {
  Vegan: 'success',
  Vegetarian: 'warning',
  'Non-Veg': 'danger',
};

const RecipeDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { recipes, loading, error } = useSelector((state) => state.recipes);
  const recipe = recipes.find((r) => r.id === id);

  const [isEditing, setIsEditing] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  useEffect(() => {
    if (recipes.length === 0) {
      dispatch(fetchRecipes());
    }
  }, [dispatch, recipes.length]);

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await dispatch(deleteRecipe(id));
      navigate('/recipes', { replace: true });
    } catch {
      setDeleting(false);
      setShowConfirm(false);
    }
  };

  if (loading && !recipe) {
    return (
      <div className="loading-state">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Loading…</span>
        </div>
        <p>Loading recipe…</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container py-5">
        <div className="custom-alert">⚠️ {error}</div>
      </div>
    );
  }

  if (!recipe) {
    return (
      <div className="details-page">
        <div className="container">
          <div className="empty-state">
            <div className="empty-state-icon">🔍</div>
            <h4>Recipe Not Found</h4>
            <p>This recipe might have been deleted.</p>
            <Link to="/recipes" className="btn btn-primary mt-3">
              ← Back to Recipes
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (isEditing) {
    return (
      <div className="details-page">
        <div className="container">
          <div className="d-flex align-items-center gap-3 mb-4">
            <button
              id="btn-back-details"
              className="btn btn-outline-secondary btn-sm"
              onClick={() => setIsEditing(false)}
            >
              ← Cancel Edit
            </button>
            <h2 style={{ fontSize: '1.3rem', fontWeight: 700, margin: 0, color: 'var(--text-primary)' }}>
              ✏️ Editing: {recipe.title}
            </h2>
          </div>
          <div className="form-card">
            <RecipeForm
              existingRecipe={recipe}
              onCancel={() => setIsEditing(false)}
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="details-page">
      <div className="container">
        <Link
          id="btn-back-list"
          to="/recipes"
          className="btn btn-outline-secondary btn-sm mb-4"
        >
          ← Back to Recipes
        </Link>

        <div className="details-card">
          <div className="details-header">
            <div className="details-emoji">
              {CATEGORY_EMOJI[recipe.category] || CATEGORY_EMOJI.Default}
            </div>
            <h1 className="details-title">{recipe.title}</h1>

            <div className="d-flex flex-wrap gap-2 mb-3">
              <span className="badge bg-secondary fs-6 px-3 py-2">
                {recipe.category}
              </span>
              <span className={`badge bg-${DIET_BADGE[recipe.diet] || 'secondary'} fs-6 px-3 py-2`}>
                {recipe.diet}
              </span>
              <span
                className="badge px-3 py-2 fs-6"
                style={{ background: 'rgba(255,255,255,0.08)', color: 'var(--text-secondary)' }}
              >
                📅 {new Date(recipe.date).toLocaleDateString('en-GB', {
                  day: 'numeric', month: 'long', year: 'numeric',
                })}
              </span>
            </div>

            <div className="d-flex gap-2">
              <button
                id="btn-edit-recipe"
                className="btn btn-outline-primary"
                onClick={() => setIsEditing(true)}
              >
                ✏️ Edit Recipe
              </button>
              <button
                id="btn-delete-recipe"
                className="btn btn-outline-danger"
                onClick={() => setShowConfirm(true)}
              >
                🗑️ Delete
              </button>
            </div>
          </div>

          <div className="details-body">
            {recipe.description && (
              <div className="info-section">
                <div className="info-section-title">📝 Description</div>
                <div className="info-section-content">{recipe.description}</div>
              </div>
            )}

            <div className="info-section">
              <div className="info-section-title">🧂 Ingredients</div>
              <div className="info-section-content">
                <ul style={{ paddingLeft: '1.2rem', margin: 0 }}>
                  {recipe.ingredients
                    .split(/,|\n/)
                    .map((ing) => ing.trim())
                    .filter(Boolean)
                    .map((ing, idx) => (
                      <li key={idx} style={{ marginBottom: '0.3rem' }}>{ing}</li>
                    ))}
                </ul>
              </div>
            </div>

            <div
              style={{
                fontSize: '0.75rem',
                color: 'var(--text-muted)',
                borderTop: '1px solid var(--border)',
                paddingTop: '1rem',
                marginTop: '1rem',
              }}
            >
              Recipe ID: <code style={{ color: 'var(--primary)' }}>{recipe.id}</code>
            </div>
          </div>
        </div>

        {showConfirm && (
          <div
            id="delete-modal-backdrop"
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(0,0,0,0.7)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 9999,
              backdropFilter: 'blur(6px)',
            }}
          >
            <div
              style={{
                background: 'var(--surface)',
                border: '1px solid rgba(220,53,69,0.4)',
                borderRadius: '20px',
                padding: '2rem',
                maxWidth: '380px',
                width: '90%',
                textAlign: 'center',
              }}
            >
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>⚠️</div>
              <h3 style={{ color: 'var(--text-primary)', marginBottom: '0.5rem', fontSize: '1.2rem', fontWeight: 700 }}>
                Delete Recipe?
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
                Are you sure you want to permanently delete <strong>"{recipe.title}"</strong>? This cannot be undone.
              </p>
              <div className="d-flex gap-2 justify-content-center">
                <button
                  id="btn-confirm-delete"
                  className="btn btn-danger"
                  onClick={handleDelete}
                  disabled={deleting}
                >
                  {deleting ? (
                    <><span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>Deleting…</>
                  ) : '🗑️ Yes, Delete'}
                </button>
                <button
                  id="btn-cancel-delete"
                  className="btn btn-outline-secondary"
                  onClick={() => setShowConfirm(false)}
                  disabled={deleting}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default RecipeDetails;
