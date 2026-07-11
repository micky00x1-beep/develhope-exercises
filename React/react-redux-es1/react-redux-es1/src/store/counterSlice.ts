import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

const initialState = 0;

const counterSlice = createSlice({
  name: "counter",
  initialState,

  reducers: {
    increment: (state, action: PayloadAction<number>) => {
      return state + action.payload;
    },

    decrement: (state, action: PayloadAction<number>) => {
      return state - action.payload;
    },

    reset: (_, action: PayloadAction<number>) => {
  return action.payload;
},
  },
});

export const {
  increment,
  decrement,
  reset,
} = counterSlice.actions;

export default counterSlice.reducer;