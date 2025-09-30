// src/reducers/index.js
import { combineReducers } from 'redux';

// User reducer
const userReducer = (state = null, action) => {
  switch (action.type) {
    case 'SET_USER':
      return action.payload;
    case 'CLEAR_USER':
      return null;
    default:
      return state;
  }
};

// Products reducer
const productsReducer = (state = [], action) => {
  switch (action.type) {
    case 'SET_PRODUCTS':
      return action.payload;
    case 'ADD_PRODUCT':
      return [...state, action.payload];
    default:
      return state;
  }
};

// Cart reducer
const cartReducer = (state = [], action) => {
  switch (action.type) {
    case 'ADD_TO_CART':
      return [...state, action.payload];
    case 'REMOVE_FROM_CART':
      return state.filter(item => item.id !== action.payload);
    case 'CLEAR_CART':
      return [];
    default:
      return state;
  }
};

// Diet plan reducer
const dietPlanReducer = (state = null, action) => {
  switch (action.type) {
    case 'SET_DIET_PLAN':
      return action.payload;
    case 'CLEAR_DIET_PLAN':
      return null;
    default:
      return state;
  }
};

export default combineReducers({
  user: userReducer,
  products: productsReducer,
  cart: cartReducer,
  dietPlan: dietPlanReducer
});