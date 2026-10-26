import React from 'react';
import { mount } from 'enzyme';
import { Provider } from 'react-redux';
import NoteCard from '../components/Notes/NoteCard';
import { createTestStore } from '../testUtils';

describe('NoteCard Component (Enzyme Mount & Redux Store Testing)', () => {
  const sampleNote = {
    id: 'note-101',
    title: 'Test Note Title',
    description: 'Detailed description for test',
    color: '#FFF0DB',
    isPinned: false,
    isArchived: false,
    isTrash: false,
    reminder: 'Tomorrow, 10:00 AM',
    labels: ['Work', 'Important'],
    collaborators: [
      { id: 'c1', name: 'Alice Walker', email: 'alice@fundoo.org' }
    ]
  };

  let store;

  beforeEach(() => {
    store = createTestStore({
      notes: {
        items: [sampleNote],
        activeNoteIdForModal: null,
        collaboratorModalNoteId: null
      }
    });
  });

  it('should render NoteCard with title and description', () => {
    const wrapper = mount(
      <Provider store={store}>
        <NoteCard note={sampleNote} />
      </Provider>
    );

    expect(wrapper.find('.note-card-title').text()).toBe('Test Note Title');
    expect(wrapper.find('.note-card-desc').text()).toBe('Detailed description for test');
  });

  it('should render collaborator indicators (Collaborate notes requirement)', () => {
    const wrapper = mount(
      <Provider store={store}>
        <NoteCard note={sampleNote} />
      </Provider>
    );

    expect(wrapper.find('.collaborator-avatars-row').exists()).toBe(true);
    expect(wrapper.find('.card-collab-avatar').length).toBe(1);
  });

  it('should render labels chips', () => {
    const wrapper = mount(
      <Provider store={store}>
        <NoteCard note={sampleNote} />
      </Provider>
    );

    expect(wrapper.find('.card-badge.label').length).toBe(2);
  });

  it('should toggle pinNote when pin button is clicked', () => {
    const wrapper = mount(
      <Provider store={store}>
        <NoteCard note={sampleNote} />
      </Provider>
    );

    const pinBtn = wrapper.find('.card-pin-btn');
    pinBtn.simulate('click');

    const updatedNote = store.getState().notes.items.find((n) => n.id === 'note-101');
    expect(updatedNote.isPinned).toBe(true);
  });

  it('should update collaboratorModalNoteId in Redux when clicking collaborator button', () => {
    const wrapper = mount(
      <Provider store={store}>
        <NoteCard note={sampleNote} />
      </Provider>
    );

    const collabBtn = wrapper.find('.card-action-btn[title="Collaborator"]');
    collabBtn.simulate('click');

    expect(store.getState().notes.collaboratorModalNoteId).toBe('note-101');
  });
});
