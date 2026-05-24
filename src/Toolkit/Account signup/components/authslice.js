// todoSlice.js

import { createSlice } from '@reduxjs/toolkit';


const initialState = {
  users: [],
  currentUser:null
};

// Create the slice
const authslice = createSlice({
  name: 'authentication',
  initialState,
  reducers: {
    
    signup: (state, action) => {
     
      state.users.push({
        email: action.payload.email,         
        password: action.payload.password,
        username: action.payload.username,         
      });
    },

    signin: (state, action) => {
    state.currentUser = state.users.find(
        (i) =>i.email === action.payload.email && 
        i.password===action.payload.password
      );
    },


    // Edit todo text
    logout: (state, action) => {
      // action.payload = { id, text }
      state.currentUser  = null;
    }
  }
});

// Export action creators
export const {signup, signin, logout} = authslice.actions;

// Export reducer
export default authslice.reducer;