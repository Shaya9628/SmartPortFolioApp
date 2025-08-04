import { createSlice } from '@reduxjs/toolkit';

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    isAuthenticated: false,
    isBiometricEnabled: false,
  },
  reducers: {
    login(state) {
      state.isAuthenticated = true;
    },
    logout(state) {
      state.isAuthenticated = false;
    },
    enableBiometric(state) {
      state.isBiometricEnabled = true;
    },
  },
});

export const { login, logout, enableBiometric } = authSlice.actions;
export default authSlice.reducer;
