import { applyMiddleware, combineReducers, createStore } from 'redux';
import { thunk as thunkMiddleware } from 'redux-thunk';
import { authReducer } from './slices/authSlice';
import { productsReducer } from './slices/productsSlice';

const rootReducer = combineReducers({
  auth: authReducer,
  products: productsReducer
});

export const store = createStore(rootReducer, applyMiddleware(thunkMiddleware));


