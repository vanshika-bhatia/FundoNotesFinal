import React from 'react';
import { configureStore } from '@reduxjs/toolkit';
import { Provider } from 'react-redux';
import notesReducer from './store/notesSlice';
import labelsReducer from './store/labelsSlice';
import authReducer from './store/authSlice';
import uiReducer from './store/uiSlice';

export const createTestStore = (preloadedState = {}) => {
  return configureStore({
    reducer: {
      notes: notesReducer,
      labels: labelsReducer,
      auth: authReducer,
      ui: uiReducer
    },
    preloadedState
  });
};

export const wrapWithProvider = (ui, store = createTestStore()) => {
  return <Provider store={store}>{ui}</Provider>;
};
