import labelsReducer, {
  addLabel,
  editLabel,
  deleteLabel,
  setEditLabelsModalOpen
} from '../store/labelsSlice';

describe('Labels Redux Slice Unit Tests', () => {
  const initialState = {
    items: [
      { id: 'lbl-1', name: 'Work' },
      { id: 'lbl-2', name: 'Personal' }
    ],
    isEditLabelsModalOpen: false
  };

  it('should add a new label', () => {
    const state = labelsReducer(initialState, addLabel('Ideas'));
    expect(state.items.length).toBe(3);
    expect(state.items[2].name).toBe('Ideas');
  });

  it('should not add duplicate label name', () => {
    const state = labelsReducer(initialState, addLabel('work'));
    expect(state.items.length).toBe(2);
  });

  it('should edit an existing label', () => {
    const state = labelsReducer(initialState, editLabel({ id: 'lbl-1', newName: 'Career' }));
    expect(state.items.find((l) => l.id === 'lbl-1').name).toBe('Career');
  });

  it('should delete a label', () => {
    const state = labelsReducer(initialState, deleteLabel('lbl-2'));
    expect(state.items.length).toBe(1);
    expect(state.items.some((l) => l.id === 'lbl-2')).toBe(false);
  });

  it('should toggle edit labels modal open/close', () => {
    const openState = labelsReducer(initialState, setEditLabelsModalOpen(true));
    expect(openState.isEditLabelsModalOpen).toBe(true);

    const closedState = labelsReducer(openState, setEditLabelsModalOpen(false));
    expect(closedState.isEditLabelsModalOpen).toBe(false);
  });
});
