import React from 'react';
import { mount } from 'enzyme';
import { Provider } from 'react-redux';
import CollaboratorModal from '../components/Modals/CollaboratorModal';
import { createTestStore } from '../testUtils';

describe('CollaboratorModal Component (Enzyme Mount & Portal Testing)', () => {
  let store;

  beforeEach(() => {
    store = createTestStore({
      notes: {
        collaboratorModalNoteId: 'note-1',
        items: [
          {
            id: 'note-1',
            title: 'Collaborative Sprint Plan',
            collaborators: [
              { id: 'c1', name: 'Alice Walker', email: 'alice@fundoo.org' }
            ]
          }
        ]
      },
      auth: {
        currentUser: { name: 'Owner User', email: 'owner@fundoo.org' }
      }
    });
  });

  it('should render modal with owner and existing collaborators into portal', () => {
    const wrapper = mount(
      <Provider store={store}>
        <CollaboratorModal />
      </Provider>
    );

    const portalRoot = document.getElementById('portal-root');
    expect(portalRoot).not.toBeNull();
    expect(portalRoot.textContent).toContain('Collaborators');
    expect(portalRoot.textContent).toContain('Owner User');
    expect(portalRoot.textContent).toContain('Alice Walker');
  });

  it('should render email input for adding collaborator', () => {
    mount(
      <Provider store={store}>
        <CollaboratorModal />
      </Provider>
    );

    const input = document.querySelector('.collaborator-email-input');
    expect(input).not.toBeNull();
    expect(input.getAttribute('placeholder')).toBe('Person or email to share with');
  });
});
