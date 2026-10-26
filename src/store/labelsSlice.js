import { createSlice } from '@reduxjs/toolkit';
import { INITIAL_LABELS } from '../services/mockData';
import { storageService } from '../services/storageService';

const initialLabels = storageService.getStoredLabels(INITIAL_LABELS);

const labelsSlice = createSlice({
  name: 'labels',
  initialState: {
    items: initialLabels,
    isEditLabelsModalOpen: false
  },
  reducers: {
    addLabel: (state, action) => {
      const name = (action.payload || '').trim();
      if (!name) return;
      const exists = state.items.some(l => l.name.toLowerCase() === name.toLowerCase());
      if (!exists) {
        state.items.push({
          id: `label-${Date.now()}`,
          name
        });
        storageService.saveStoredLabels(state.items);
      }
    },

    editLabel: (state, action) => {
      const { id, newName } = action.payload;
      const label = state.items.find(l => l.id === id);
      if (label && newName.trim()) {
        label.name = newName.trim();
        storageService.saveStoredLabels(state.items);
      }
    },

    deleteLabel: (state, action) => {
      state.items = state.items.filter(l => l.id !== action.payload);
      storageService.saveStoredLabels(state.items);
    },

    setEditLabelsModalOpen: (state, action) => {
      state.isEditLabelsModalOpen = !!action.payload;
    }
  }
});

export const { addLabel, editLabel, deleteLabel, setEditLabelsModalOpen } = labelsSlice.actions;
export default labelsSlice.reducer;
