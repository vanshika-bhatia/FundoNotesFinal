import { createSlice } from '@reduxjs/toolkit';
import { INITIAL_NOTES } from '../services/mockData';
import { storageService } from '../services/storageService';

// Initialize from LocalStorage or fall back to INITIAL_NOTES
const initialNotes = storageService.getStoredNotes(INITIAL_NOTES);

const notesSlice = createSlice({
  name: 'notes',
  initialState: {
    items: initialNotes,
    activeNoteIdForModal: null, // Note currently being edited in Portal modal
    collaboratorModalNoteId: null // Note currently editing collaborators
  },
  reducers: {
    addNote: (state, action) => {
      const newNote = {
        id: `note-${Date.now()}`,
        title: action.payload.title || '',
        description: action.payload.description || '',
        color: action.payload.color || '#FFFFFF',
        isPinned: !!action.payload.isPinned,
        isArchived: !!action.payload.isArchived,
        isTrash: false,
        reminder: action.payload.reminder || null,
        labels: action.payload.labels || [],
        collaborators: action.payload.collaborators || [],
        updatedAt: new Date().toISOString()
      };
      state.items.unshift(newNote);
      storageService.saveStoredNotes(state.items);
    },

    updateNote: (state, action) => {
      const { id, ...updates } = action.payload;
      const index = state.items.findIndex(n => n.id === id);
      if (index !== -1) {
        state.items[index] = {
          ...state.items[index],
          ...updates,
          updatedAt: new Date().toISOString()
        };
        storageService.saveStoredNotes(state.items);
      }
    },

    trashNote: (state, action) => {
      const note = state.items.find(n => n.id === action.payload);
      if (note) {
        note.isTrash = true;
        note.isPinned = false;
        note.updatedAt = new Date().toISOString();
        storageService.saveStoredNotes(state.items);
      }
    },

    restoreNote: (state, action) => {
      const note = state.items.find(n => n.id === action.payload);
      if (note) {
        note.isTrash = false;
        note.updatedAt = new Date().toISOString();
        storageService.saveStoredNotes(state.items);
      }
    },

    permanentDeleteNote: (state, action) => {
      state.items = state.items.filter(n => n.id !== action.payload);
      storageService.saveStoredNotes(state.items);
    },

    emptyTrash: (state) => {
      state.items = state.items.filter(n => !n.isTrash);
      storageService.saveStoredNotes(state.items);
    },

    archiveNote: (state, action) => {
      const note = state.items.find(n => n.id === action.payload);
      if (note) {
        note.isArchived = !note.isArchived;
        if (note.isArchived) note.isPinned = false;
        note.updatedAt = new Date().toISOString();
        storageService.saveStoredNotes(state.items);
      }
    },

    pinNote: (state, action) => {
      const note = state.items.find(n => n.id === action.payload);
      if (note) {
        note.isPinned = !note.isPinned;
        if (note.isPinned) note.isArchived = false;
        note.updatedAt = new Date().toISOString();
        storageService.saveStoredNotes(state.items);
      }
    },

    setNoteColor: (state, action) => {
      const { id, color } = action.payload;
      const note = state.items.find(n => n.id === id);
      if (note) {
        note.color = color;
        note.updatedAt = new Date().toISOString();
        storageService.saveStoredNotes(state.items);
      }
    },

    // Collaborators management
    addCollaborator: (state, action) => {
      const { noteId, collaborator } = action.payload;
      const note = state.items.find(n => n.id === noteId);
      if (note) {
        if (!note.collaborators) note.collaborators = [];
        const exists = note.collaborators.some(c => c.email.toLowerCase() === collaborator.email.toLowerCase());
        if (!exists) {
          note.collaborators.push(collaborator);
          note.updatedAt = new Date().toISOString();
          storageService.saveStoredNotes(state.items);
        }
      }
    },

    removeCollaborator: (state, action) => {
      const { noteId, email } = action.payload;
      const note = state.items.find(n => n.id === noteId);
      if (note && note.collaborators) {
        note.collaborators = note.collaborators.filter(c => c.email.toLowerCase() !== email.toLowerCase());
        note.updatedAt = new Date().toISOString();
        storageService.saveStoredNotes(state.items);
      }
    },

    // Labels management on notes
    addLabelToNote: (state, action) => {
      const { noteId, label } = action.payload;
      const note = state.items.find(n => n.id === noteId);
      if (note) {
        if (!note.labels) note.labels = [];
        if (!note.labels.includes(label)) {
          note.labels.push(label);
          note.updatedAt = new Date().toISOString();
          storageService.saveStoredNotes(state.items);
        }
      }
    },

    removeLabelFromNote: (state, action) => {
      const { noteId, label } = action.payload;
      const note = state.items.find(n => n.id === noteId);
      if (note && note.labels) {
        note.labels = note.labels.filter(l => l !== label);
        note.updatedAt = new Date().toISOString();
        storageService.saveStoredNotes(state.items);
      }
    },

    setNoteReminder: (state, action) => {
      const { noteId, reminder } = action.payload;
      const note = state.items.find(n => n.id === noteId);
      if (note) {
        note.reminder = reminder;
        note.updatedAt = new Date().toISOString();
        storageService.saveStoredNotes(state.items);
      }
    },

    setActiveNoteForModal: (state, action) => {
      state.activeNoteIdForModal = action.payload;
    },

    setCollaboratorModalNoteId: (state, action) => {
      state.collaboratorModalNoteId = action.payload;
    }
  }
});

export const {
  addNote,
  updateNote,
  trashNote,
  restoreNote,
  permanentDeleteNote,
  emptyTrash,
  archiveNote,
  pinNote,
  setNoteColor,
  addCollaborator,
  removeCollaborator,
  addLabelToNote,
  removeLabelFromNote,
  setNoteReminder,
  setActiveNoteForModal,
  setCollaboratorModalNoteId
} = notesSlice.actions;

export default notesSlice.reducer;
