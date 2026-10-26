import { createSlice } from '@reduxjs/toolkit';
import { storageService } from '../services/storageService';

const initialViewMode = storageService.getSessionViewMode();

const uiSlice = createSlice({
  name: 'ui',
  initialState: {
    searchQuery: '',
    isSidebarOpen: true,
    viewMode: initialViewMode, // 'grid' | 'list'
    showProfilerHUD: false, // Live React Profiler HUD overlay
    showStorageModal: false, // Live Cookies/SessionStorage inspector
    profilerMetrics: {
      id: 'FundooNotesApp',
      phase: 'idle',
      actualDuration: 0,
      baseDuration: 0,
      renderCount: 0,
      lastCommitTime: 0
    }
  },
  reducers: {
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload || '';
    },

    clearSearchQuery: (state) => {
      state.searchQuery = '';
    },

    toggleSidebar: (state) => {
      state.isSidebarOpen = !state.isSidebarOpen;
    },

    setSidebarOpen: (state, action) => {
      state.isSidebarOpen = !!action.payload;
    },

    toggleViewMode: (state) => {
      state.viewMode = state.viewMode === 'grid' ? 'list' : 'grid';
      storageService.setSessionViewMode(state.viewMode);
    },

    toggleProfilerHUD: (state) => {
      state.showProfilerHUD = !state.showProfilerHUD;
    },

    toggleStorageModal: (state) => {
      state.showStorageModal = !state.showStorageModal;
    },

    updateProfilerMetrics: (state, action) => {
      const { id, phase, actualDuration, baseDuration, commitTime } = action.payload;
      state.profilerMetrics = {
        id,
        phase,
        actualDuration: Number(actualDuration.toFixed(2)),
        baseDuration: Number(baseDuration.toFixed(2)),
        renderCount: state.profilerMetrics.renderCount + 1,
        lastCommitTime: commitTime
      };
    }
  }
});

export const {
  setSearchQuery,
  clearSearchQuery,
  toggleSidebar,
  setSidebarOpen,
  toggleViewMode,
  toggleProfilerHUD,
  toggleStorageModal,
  updateProfilerMetrics
} = uiSlice.actions;

export default uiSlice.reducer;
