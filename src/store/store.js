import { createStore, combineReducers, applyMiddleware } from 'redux';
import { thunk } from 'redux-thunk';
import authReducer from './authReducer';
import recipeReducer from './recipeReducer';

const rootReducer = combineReducers({
  auth: authReducer,
  recipes: recipeReducer,
});

const store = createStore(rootReducer, applyMiddleware(thunk));

export default store;
