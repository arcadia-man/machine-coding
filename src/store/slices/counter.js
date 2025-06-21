import { createSlice } from "@reduxjs/toolkit";

const counterSlice = createSlice({
  name: 'counter',
  initialState: {
    value: 0
  },
  reducers: {
    increment: (state, action) => {
      state.value = state.value + 1;
    },

    decrement: (state, action) => {
      state.value = state.value - 1;
    },

    setTheme: (state, action) => {
      state.settings.theme = action.payload;
    }
  }
});

export const { increment, decrement, setTheme } = counterSlice.actions

export default counterSlice.reducer;
