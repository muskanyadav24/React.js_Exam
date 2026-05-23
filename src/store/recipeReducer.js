const API_URL = 'http://localhost:3001/recipes';

export const FETCH_RECIPES_REQUEST = 'RECIPES/FETCH_REQUEST';
export const FETCH_RECIPES_SUCCESS = 'RECIPES/FETCH_SUCCESS';
export const FETCH_RECIPES_FAILURE = 'RECIPES/FETCH_FAILURE';

export const ADD_RECIPE_REQUEST = 'RECIPES/ADD_REQUEST';
export const ADD_RECIPE_SUCCESS = 'RECIPES/ADD_SUCCESS';
export const ADD_RECIPE_FAILURE = 'RECIPES/ADD_FAILURE';

export const UPDATE_RECIPE_REQUEST = 'RECIPES/UPDATE_REQUEST';
export const UPDATE_RECIPE_SUCCESS = 'RECIPES/UPDATE_SUCCESS';
export const UPDATE_RECIPE_FAILURE = 'RECIPES/UPDATE_FAILURE';

export const DELETE_RECIPE_REQUEST = 'RECIPES/DELETE_REQUEST';
export const DELETE_RECIPE_SUCCESS = 'RECIPES/DELETE_SUCCESS';
export const DELETE_RECIPE_FAILURE = 'RECIPES/DELETE_FAILURE';

export const SET_SORT_BY = 'RECIPES/SET_SORT_BY';
export const SET_FILTER_CATEGORY = 'RECIPES/SET_FILTER_CATEGORY';
export const SET_FILTER_DIET = 'RECIPES/SET_FILTER_DIET';

export const setSortBy = (sortBy) => ({ type: SET_SORT_BY, payload: sortBy });
export const setFilterCategory = (category) => ({ type: SET_FILTER_CATEGORY, payload: category });
export const setFilterDiet = (diet) => ({ type: SET_FILTER_DIET, payload: diet });

export const fetchRecipes = () => async (dispatch) => {
  dispatch({ type: FETCH_RECIPES_REQUEST });
  try {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error('Failed to fetch recipes');
    const data = await res.json();
    dispatch({ type: FETCH_RECIPES_SUCCESS, payload: data });
  } catch (err) {
    dispatch({ type: FETCH_RECIPES_FAILURE, payload: err.message });
  }
};

export const addRecipe = (recipe) => async (dispatch) => {
  dispatch({ type: ADD_RECIPE_REQUEST });
  try {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(recipe),
    });
    if (!res.ok) throw new Error('Failed to add recipe');
    const data = await res.json();
    dispatch({ type: ADD_RECIPE_SUCCESS, payload: data });
    return data;
  } catch (err) {
    dispatch({ type: ADD_RECIPE_FAILURE, payload: err.message });
    throw err;
  }
};

export const updateRecipe = (recipe) => async (dispatch) => {
  dispatch({ type: UPDATE_RECIPE_REQUEST });
  try {
    const res = await fetch(`${API_URL}/${recipe.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(recipe),
    });
    if (!res.ok) throw new Error('Failed to update recipe');
    const data = await res.json();
    dispatch({ type: UPDATE_RECIPE_SUCCESS, payload: data });
    return data;
  } catch (err) {
    dispatch({ type: UPDATE_RECIPE_FAILURE, payload: err.message });
    throw err;
  }
};

export const deleteRecipe = (id) => async (dispatch) => {
  dispatch({ type: DELETE_RECIPE_REQUEST });
  try {
    const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('Failed to delete recipe');
    dispatch({ type: DELETE_RECIPE_SUCCESS, payload: id });
  } catch (err) {
    dispatch({ type: DELETE_RECIPE_FAILURE, payload: err.message });
    throw err;
  }
};

export const selectProcessedRecipes = (state) => {
  const { recipes, sortBy, filterCategory, filterDiet } = state.recipes;
  let list = [...recipes];

  if (filterCategory && filterCategory !== 'All') {
    list = list.filter((r) => r.category === filterCategory);
  }
  if (filterDiet && filterDiet !== 'All') {
    list = list.filter((r) => r.diet === filterDiet);
  }
  switch (sortBy) {
    case 'name-asc':
      list.sort((a, b) => a.title.localeCompare(b.title));
      break;
    case 'name-desc':
      list.sort((a, b) => b.title.localeCompare(a.title));
      break;
    case 'date-newest':
      list.sort((a, b) => new Date(b.date) - new Date(a.date));
      break;
    case 'date-oldest':
      list.sort((a, b) => new Date(a.date) - new Date(b.date));
      break;
    default:
      break;
  }
  return list;
};

const initialState = {
  recipes: [],
  loading: false,
  error: null,
  sortBy: 'date-newest',
  filterCategory: 'All',
  filterDiet: 'All',
};

const recipeReducer = (state = initialState, action) => {
  switch (action.type) {
    case FETCH_RECIPES_REQUEST:
      return { ...state, loading: true, error: null };
    case FETCH_RECIPES_SUCCESS:
      return { ...state, loading: false, recipes: action.payload };
    case FETCH_RECIPES_FAILURE:
      return { ...state, loading: false, error: action.payload };
    case ADD_RECIPE_REQUEST:
      return { ...state, loading: true, error: null };
    case ADD_RECIPE_SUCCESS:
      return { ...state, loading: false, recipes: [...state.recipes, action.payload] };
    case ADD_RECIPE_FAILURE:
      return { ...state, loading: false, error: action.payload };
    case UPDATE_RECIPE_REQUEST:
      return { ...state, loading: true, error: null };
    case UPDATE_RECIPE_SUCCESS:
      return {
        ...state,
        loading: false,
        recipes: state.recipes.map((r) =>
          r.id === action.payload.id ? action.payload : r
        ),
      };
    case UPDATE_RECIPE_FAILURE:
      return { ...state, loading: false, error: action.payload };
    case DELETE_RECIPE_REQUEST:
      return { ...state, loading: true, error: null };
    case DELETE_RECIPE_SUCCESS:
      return {
        ...state,
        loading: false,
        recipes: state.recipes.filter((r) => r.id !== action.payload),
      };
    case DELETE_RECIPE_FAILURE:
      return { ...state, loading: false, error: action.payload };
    case SET_SORT_BY:
      return { ...state, sortBy: action.payload };
    case SET_FILTER_CATEGORY:
      return { ...state, filterCategory: action.payload };
    case SET_FILTER_DIET:
      return { ...state, filterDiet: action.payload };
    default:
      return state;
  }
};

export default recipeReducer;
