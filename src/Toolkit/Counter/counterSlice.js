import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  value: 0,
};


const counterSlice = createSlice({
  name: 'counter',
  initialState,
  reducers: {
    increment: (state, action) => {
      state.value += 1; 
    },
    decrement: (state, action ) => {
      state.value-=1;
    },
    add: (state, action ) => {
      state.value+= action.payload ;
    }
  },
});


export const { increment, decrement,add} = counterSlice.actions;
export default counterSlice.reducer;