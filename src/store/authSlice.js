import { createSlice } from '@reduxjs/toolkit';
import { storageService } from '../services/storageService';
import { INITIAL_USER } from '../services/mockData';

// Check existing cookie / session on startup
const existingToken = storageService.getAuthToken();
const existingSessionUser = storageService.getSessionUser();
const defaultUser = existingToken ? (existingSessionUser || INITIAL_USER) : null;

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    isAuthenticated: !!existingToken,
    currentUser: defaultUser,
    token: existingToken,
    error: null,
    loading: false
  },
  reducers: {
    loginSuccess: (state, action) => {
      const { user, token, rememberMe } = action.payload;
      state.isAuthenticated = true;
      state.currentUser = user;
      state.token = token;
      state.error = null;

      // 1. Store auth token in Cookies (Main Topic: Cookies API)
      storageService.setAuthToken(token, rememberMe ? 30 : 1);
      storageService.setRememberMe(user.email, rememberMe);

      // 2. Store active session user in Session Storage (Main Topic: Session Storage API)
      storageService.setSessionUser(user);
    },

    registerSuccess: (state, action) => {
      const { user, token } = action.payload;
      state.isAuthenticated = true;
      state.currentUser = user;
      state.token = token;
      state.error = null;

      storageService.setAuthToken(token, 7);
      storageService.setSessionUser(user);
    },

    logout: (state) => {
      state.isAuthenticated = false;
      state.currentUser = null;
      state.token = null;
      state.error = null;

      // Clear both Cookies and Session Storage
      storageService.removeAuthToken();
      storageService.clearSession();
    },

    setAuthError: (state, action) => {
      state.error = action.payload;
      state.loading = false;
    },

    setAuthLoading: (state, action) => {
      state.loading = !!action.payload;
    }
  }
});

export const { loginSuccess, registerSuccess, logout, setAuthError, setAuthLoading } = authSlice.actions;
export default authSlice.reducer;
