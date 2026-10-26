import { configureStore } from '@reduxjs/toolkit';
import notesReducer from './notesSlice';
import labelsReducer from './labelsSlice';
import authReducer from './authSlice';
import uiReducer from './uiSlice';

export const store = configureStore({
  reducer: {
    notes: notesReducer,
    labels: labelsReducer,
    auth: authReducer,
    ui: uiReducer
  }
});

export default store;
