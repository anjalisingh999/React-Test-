// todoSlice.js

import { createSlice } from '@reduxjs/toolkit';

// Initial state: starts with an empty todo list
const initialState = {
  todos: []
};

// Create the slice
const todoSlice = createSlice({
  name: 'todo',
  initialState,
  reducers: {
    // Add a new todo
    add: (state, action) => {
      // action.payload will contain the text entered by the user
      // Create a new todo object and push it into state.todos
      state.todos.push({
        id: Date.now(),          // unique ID
        text: action.payload,    // todo text from input
        completed: false         // default status
      });
    },

    // Delete a todo by id
    deletetodo: (state, action) => {
      // action.payload will contain the id of the todo to delete
      state.todos = state.todos.filter(
        (todo) => todo.id !== action.payload
      );
    },


    // Edit todo text
    edit: (state, action) => {
      // action.payload = { id, text }
      const todo = state.todos.find(
        (todo) => todo.id === action.payload.id
      );

      if (todo) {
        todo.text = action.payload.text;
      }
    }
  }
});

// Export action creators
export const {add, edit, deletetodo} = todoSlice.actions;

// Export reducer
export default todoSlice.reducer;