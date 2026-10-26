import notesReducer, {
  addNote,
  updateNote,
  trashNote,
  restoreNote,
  archiveNote,
  pinNote,
  setNoteColor,
  addCollaborator,
  removeCollaborator,
  addLabelToNote,
  removeLabelFromNote
} from '../store/notesSlice';

describe('Redux Notes Slice Unit Tests', () => {
  const sampleInitialState = {
    items: [
      {
        id: 'note-1',
        title: 'Initial Note',
        description: 'Initial Description',
        color: '#FFFFFF',
        isPinned: false,
        isArchived: false,
        isTrash: false,
        reminder: null,
        labels: ['Work'],
        collaborators: []
      }
    ],
    activeNoteIdForModal: null,
    collaboratorModalNoteId: null
  };

  it('should handle addNote properly', () => {
    const action = addNote({
      title: 'New Redux Note',
      description: 'Testing Redux Toolkit',
      color: '#E2F6D5',
      labels: ['React Architecture']
    });

    const state = notesReducer(sampleInitialState, action);
    expect(state.items.length).toBe(2);
    expect(state.items[0].title).toBe('New Redux Note');
    expect(state.items[0].color).toBe('#E2F6D5');
    expect(state.items[0].labels).toContain('React Architecture');
  });

  it('should handle updateNote properly', () => {
    const action = updateNote({
      id: 'note-1',
      title: 'Updated Title',
      description: 'Updated Description'
    });

    const state = notesReducer(sampleInitialState, action);
    expect(state.items[0].title).toBe('Updated Title');
    expect(state.items[0].description).toBe('Updated Description');
  });

  it('should handle pinNote toggling', () => {
    const action = pinNote('note-1');
    const state = notesReducer(sampleInitialState, action);
    expect(state.items[0].isPinned).toBe(true);

    const unpinState = notesReducer(state, action);
    expect(unpinState.items[0].isPinned).toBe(false);
  });

  it('should handle archiveNote toggling', () => {
    const action = archiveNote('note-1');
    const state = notesReducer(sampleInitialState, action);
    expect(state.items[0].isArchived).toBe(true);
  });

  it('should handle trashNote and restoreNote', () => {
    const trashAction = trashNote('note-1');
    const trashedState = notesReducer(sampleInitialState, trashAction);
    expect(trashedState.items[0].isTrash).toBe(true);

    const restoreAction = restoreNote('note-1');
    const restoredState = notesReducer(trashedState, restoreAction);
    expect(restoredState.items[0].isTrash).toBe(false);
  });

  it('should handle setNoteColor', () => {
    const action = setNoteColor({ id: 'note-1', color: '#FA8072' });
    const state = notesReducer(sampleInitialState, action);
    expect(state.items[0].color).toBe('#FA8072');
  });

  it('should add and remove collaborators on a note', () => {
    const newCollab = {
      id: 'collab-99',
      name: 'Sam Partner',
      email: 'sam@fundoo.org'
    };

    // Add collaborator
    const addAction = addCollaborator({ noteId: 'note-1', collaborator: newCollab });
    const addedState = notesReducer(sampleInitialState, addAction);
    expect(addedState.items[0].collaborators.length).toBe(1);
    expect(addedState.items[0].collaborators[0].email).toBe('sam@fundoo.org');

    // Remove collaborator
    const removeAction = removeCollaborator({ noteId: 'note-1', email: 'sam@fundoo.org' });
    const removedState = notesReducer(addedState, removeAction);
    expect(removedState.items[0].collaborators.length).toBe(0);
  });

  it('should add and remove labels on a note', () => {
    const addLblAction = addLabelToNote({ noteId: 'note-1', label: 'Urgent' });
    const stateWithLabel = notesReducer(sampleInitialState, addLblAction);
    expect(stateWithLabel.items[0].labels).toContain('Urgent');

    const removeLblAction = removeLabelFromNote({ noteId: 'note-1', label: 'Work' });
    const stateWithoutLabel = notesReducer(stateWithLabel, removeLblAction);
    expect(stateWithoutLabel.items[0].labels).not.toContain('Work');
  });
});
