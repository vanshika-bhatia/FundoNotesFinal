import React from 'react';
import { mount } from 'enzyme';
import { Provider } from 'react-redux';
import TakeNote from '../components/Notes/TakeNote';
import { createTestStore } from '../testUtils';

describe('TakeNote Component (Enzyme Mount & Expandable Form)', () => {
  let store;

  beforeEach(() => {
    store = createTestStore({
      notes: { items: [], activeNoteIdForModal: null, collaboratorModalNoteId: null },
      labels: { items: [{ id: '1', name: 'Work' }] }
    });
  });

  it('should render collapsed form initially', () => {
    const wrapper = mount(
      <Provider store={store}>
        <TakeNote />
      </Provider>
    );

    expect(wrapper.find('.take-note-collapsed').exists()).toBe(true);
    expect(wrapper.find('.placeholder-text').text()).toBe('Take a note...');
  });

  it('should expand form on click and show title and description inputs', () => {
    const wrapper = mount(
      <Provider store={store}>
        <TakeNote />
      </Provider>
    );

    wrapper.find('.take-note-collapsed').simulate('click');

    expect(wrapper.find('.take-note-expanded').exists()).toBe(true);
    expect(wrapper.find('input.title-input').exists()).toBe(true);
    expect(wrapper.find('textarea.desc-input').exists()).toBe(true);
  });

  it('should dispatch addNote to Redux when close button is clicked with content', () => {
    const wrapper = mount(
      <Provider store={store}>
        <TakeNote />
      </Provider>
    );

    // Expand
    wrapper.find('.take-note-collapsed').simulate('click');

    // Fill title
    wrapper.find('input.title-input').simulate('change', {
      target: { value: 'My Brand New Note' }
    });

    // Fill description
    wrapper.find('textarea.desc-input').simulate('change', {
      target: { value: 'Note details description' }
    });

    // Click Close
    wrapper.find('.take-note-close-btn').simulate('click');

    const notesInStore = store.getState().notes.items;
    expect(notesInStore.length).toBe(1);
    expect(notesInStore[0].title).toBe('My Brand New Note');
    expect(notesInStore[0].description).toBe('Note details description');
  });
});
