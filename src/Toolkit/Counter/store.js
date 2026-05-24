import { configureStore } from '@reduxjs/toolkit';
import counterReducer from './counterSlice.js';

const store = configureStore({
  reducer: {
    counter: counterReducer,
  },
});

export default store;

// What configureStore() Does

// When you call configureStore(), Redux Toolkit automatically:

// Creates the Redux store.
// Combines all reducers.
// Adds middleware (such as Redux Thunk).
// Enables Redux DevTools.
// Performs useful development checks.