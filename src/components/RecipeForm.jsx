import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { addRecipe, updateRecipe } from '../store/recipeReducer';
import { v4 as uuidv4 } from 'uuid';

const CATEGORIES = ['Italian', 'Breakfast', 'Lunch', 'Dinner', 'Dessert', 'Snack', 'Other'];
const DIETS = ['Vegan', 'Vegetarian', 'Non-Veg'];

const RecipeForm = ({ existingRecipe = null, onCancel = null }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const isEditing = Boolean(existingRecipe);

  const [form, setForm] = useState({
    title: existingRecipe?.title || '',
    description: existingRecipe?.description || '',
    ingredients: existingRecipe?.ingredients || '',
    category: existingRecipe?.category || 'Dinner',
    diet: existingRecipe?.diet || 'Non-Veg',
    date: existingRecipe?.date || new Date().toISOString().split('T')[0],
  });

  const [touched, setTouched] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleBlur = (e) => {
    setTouched({ ...touched, [e.target.name]: true });
  };

  const isInvalid = (field) => touched[field] && !form[field].trim();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setTouched({ title: true, ingredients: true });
    if (!form.title.trim() || !form.ingredients.trim()) return;

    setSubmitting(true);
    setSubmitError(null);
    try {
      if (isEditing) {
        await dispatch(updateRecipe({ ...existingRecipe, ...form }));
        if (onCancel) onCancel();
      } else {
        const newRecipe = { id: uuidv4(), ...form };
        await dispatch(addRecipe(newRecipe));
        navigate('/recipes');
      }
    } catch (err) {
      setSubmitError('Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className={isEditing ? '' : 'form-page'}>
      <div className="container">
        {!isEditing && (
          <div className="page-hero mb-4" style={{ borderRadius: '16px', marginBottom: '2rem' }}>
            <div className="container">
              <h1>➕ Add New Recipe</h1>
              <p>Share a delicious recipe with the community.</p>
            </div>
          </div>
        )}

        <div className={isEditing ? '' : 'row justify-content-center'}>
          <div className={isEditing ? '' : 'col-12 col-lg-8'}>
            <div className="form-card">
              {!isEditing && (
                <h2 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '1.5rem', color: 'var(--text-primary)' }}>
                  Recipe Details
                </h2>
              )}

              {submitError && (
                <div className="custom-alert mb-3">⚠️ {submitError}</div>
              )}

              <form onSubmit={handleSubmit} noValidate>
                <div className="mb-3">
                  <label htmlFor="recipe-title" className="form-label">
                    Recipe Title <span style={{ color: 'var(--primary)' }}>*</span>
                  </label>
                  <input
                    id="recipe-title"
                    type="text"
                    name="title"
                    className={`form-control ${isInvalid('title') ? 'is-invalid' : ''}`}
                    placeholder="e.g. Creamy Mushroom Pasta"
                    value={form.title}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                  <div className="invalid-feedback">Recipe title is required.</div>
                </div>

                <div className="mb-3">
                  <label htmlFor="recipe-description" className="form-label">Description</label>
                  <textarea
                    id="recipe-description"
                    name="description"
                    className="form-control"
                    placeholder="Brief description of the recipe…"
                    rows={2}
                    value={form.description}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="recipe-ingredients" className="form-label">
                    Ingredients <span style={{ color: 'var(--primary)' }}>*</span>
                  </label>
                  <textarea
                    id="recipe-ingredients"
                    name="ingredients"
                    className={`form-control ${isInvalid('ingredients') ? 'is-invalid' : ''}`}
                    placeholder="List ingredients separated by commas or line breaks…"
                    rows={4}
                    value={form.ingredients}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                  <div className="invalid-feedback">Ingredients are required.</div>
                </div>

                <div className="row g-3 mb-3">
                  <div className="col-12 col-sm-6">
                    <label htmlFor="recipe-category" className="form-label">Category</label>
                    <select
                      id="recipe-category"
                      name="category"
                      className="form-select"
                      value={form.category}
                      onChange={handleChange}
                    >
                      {CATEGORIES.map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                  <div className="col-12 col-sm-6">
                    <label htmlFor="recipe-diet" className="form-label">Dietary</label>
                    <select
                      id="recipe-diet"
                      name="diet"
                      className="form-select"
                      value={form.diet}
                      onChange={handleChange}
                    >
                      {DIETS.map((d) => (
                        <option key={d} value={d}>{d}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="mb-4">
                  <label htmlFor="recipe-date" className="form-label">Date Added</label>
                  <input
                    id="recipe-date"
                    type="date"
                    name="date"
                    className="form-control"
                    value={form.date}
                    onChange={handleChange}
                  />
                </div>

                <div className="d-flex gap-2 flex-wrap">
                  <button
                    id="btn-submit-recipe"
                    type="submit"
                    className="btn btn-primary"
                    disabled={submitting}
                    style={{ minWidth: '140px' }}
                  >
                    {submitting ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                        Saving…
                      </>
                    ) : isEditing ? (
                      '💾 Save Changes'
                    ) : (
                      '🍳 Add Recipe'
                    )}
                  </button>

                  {isEditing && onCancel && (
                    <button
                      id="btn-cancel-edit"
                      type="button"
                      className="btn btn-outline-secondary"
                      onClick={onCancel}
                    >
                      Cancel
                    </button>
                  )}

                  {!isEditing && (
                    <button
                      id="btn-cancel-add"
                      type="button"
                      className="btn btn-outline-secondary"
                      onClick={() => navigate('/recipes')}
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecipeForm;
