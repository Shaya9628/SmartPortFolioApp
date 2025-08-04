import { createSlice } from '@reduxjs/toolkit';

const portfolioSlice = createSlice({
  name: 'portfolio',
  initialState: {
    assets: [],
    totalValue: 0,
  },
  reducers: {
    setAssets(state, action) {
      state.assets = action.payload;
    },
    setTotalValue(state, action) {
      state.totalValue = action.payload;
    },
  },
});

export const { setAssets, setTotalValue } = portfolioSlice.actions;
export default portfolioSlice.reducer;
