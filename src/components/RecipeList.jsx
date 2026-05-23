import React, { useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import {
  fetchRecipes,
  setSortBy,
  setFilterCategory,
  setFilterDiet,
} from '../store/recipeReducer';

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

const CATEGORIES = ['All', 'Italian', 'Breakfast', 'Lunch', 'Dinner', 'Dessert', 'Snack'];
const DIETS = ['All', 'Vegan', 'Vegetarian', 'Non-Veg'];
const SORT_OPTIONS = [
  { value: 'date-newest', label: '📅 Newest First' },
  { value: 'date-oldest', label: '📅 Oldest First' },
  { value: 'name-asc', label: '🔤 Name A → Z' },
  { value: 'name-desc', label: '🔤 Name Z → A' },
];

const RecipeList = () => {
  const dispatch = useDispatch();
  const { recipes: allRecipes, loading, error, sortBy, filterCategory, filterDiet } = useSelector(
    (state) => state.recipes
  );

  const recipes = useMemo(() => {
    let list = [...allRecipes];
    if (filterCategory && filterCategory !== 'All') {
      list = list.filter((r) => r.category === filterCategory);
    }
    if (filterDiet && filterDiet !== 'All') {
      list = list.filter((r) => r.diet === filterDiet);
    }
    switch (sortBy) {
      case 'name-asc':    list.sort((a, b) => a.title.localeCompare(b.title)); break;
      case 'name-desc':   list.sort((a, b) => b.title.localeCompare(a.title)); break;
      case 'date-newest': list.sort((a, b) => new Date(b.date) - new Date(a.date)); break;
      case 'date-oldest': list.sort((a, b) => new Date(a.date) - new Date(b.date)); break;
      default: break;
    }
    return list;
  }, [allRecipes, sortBy, filterCategory, filterDiet]);

  useEffect(() => {
    dispatch(fetchRecipes());
  }, [dispatch]);

  if (loading && recipes.length === 0) {
    return (
      <div className="loading-state">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Loading…</span>
        </div>
        <p>Fetching delicious recipes…</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container py-5">
        <div className="custom-alert">
          ⚠️ {error} — make sure JSON Server is running on port 3001.
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="page-hero">
        <div className="container">
          <h1>🍴 Recipe Collection</h1>
          <p>Explore, create and manage your favourite recipes all in one place.</p>
        </div>
      </div>

      <div className="container py-4">
        <div className="filter-bar">
          <div className="filter-bar-title">🔍 Filter &amp; Sort</div>
          <div className="row g-3">
            <div className="col-12 col-sm-6 col-lg-3">
              <label htmlFor="sort-select" className="form-label">Sort By</label>
              <select
                id="sort-select"
                className="form-select"
                value={sortBy}
                onChange={(e) => dispatch(setSortBy(e.target.value))}
              >
                {SORT_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </div>

            <div className="col-12 col-sm-6 col-lg-3">
              <label htmlFor="category-select" className="form-label">Category</label>
              <select
                id="category-select"
                className="form-select"
                value={filterCategory}
                onChange={(e) => dispatch(setFilterCategory(e.target.value))}
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div className="col-12 col-sm-6 col-lg-3">
              <label htmlFor="diet-select" className="form-label">Dietary</label>
              <select
                id="diet-select"
                className="form-select"
                value={filterDiet}
                onChange={(e) => dispatch(setFilterDiet(e.target.value))}
              >
                {DIETS.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>

            <div className="col-12 col-sm-6 col-lg-3 d-flex align-items-end gap-2">
              <Link id="btn-add-recipe" to="/add-recipe" className="btn btn-primary w-100">
                ➕ Add Recipe
              </Link>
            </div>
          </div>

          <div className="mt-2" style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            Showing <strong style={{ color: 'var(--primary)' }}>{recipes.length}</strong> recipe
            {recipes.length !== 1 ? 's' : ''}
            {filterCategory !== 'All' && ` in "${filterCategory}"`}
            {filterDiet !== 'All' && ` · "${filterDiet}" only`}
          </div>
        </div>

        {recipes.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">🍳</div>
            <h4>No recipes found</h4>
            <p>Try adjusting your filters or add a new recipe!</p>
            <Link to="/add-recipe" className="btn btn-primary mt-3">
              ➕ Add First Recipe
            </Link>
          </div>
        ) : (
          <div className="row g-4">
            {recipes.map((recipe) => (
              <div key={recipe.id} className="col-12 col-sm-6 col-xl-4">
                <div className="recipe-card">
                  <div className="recipe-card-body">
                    <div className="recipe-card-emoji">
                      {CATEGORY_EMOJI[recipe.category] || CATEGORY_EMOJI.Default}
                    </div>

                    <h3 className="recipe-card-title">{recipe.title}</h3>
                    <p className="recipe-card-desc">{recipe.description}</p>

                    <div className="recipe-card-meta">
                      <span className="badge bg-secondary" style={{ background: 'rgba(255,255,255,0.08) !important' }}>
                        {recipe.category}
                      </span>
                      <span className={`badge bg-${DIET_BADGE[recipe.diet] || 'secondary'}`}>
                        {recipe.diet}
                      </span>
                    </div>
                  </div>

                  <div className="recipe-card-footer d-flex justify-content-between align-items-center">
                    <small style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>
                      📅 {new Date(recipe.date).toLocaleDateString('en-GB', {
                        day: 'numeric', month: 'short', year: 'numeric',
                      })}
                    </small>
                    <Link
                      id={`btn-view-${recipe.id}`}
                      to={`/recipes/${recipe.id}`}
                      className="btn btn-outline-primary btn-sm"
                    >
                      View Details →
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default RecipeList;
