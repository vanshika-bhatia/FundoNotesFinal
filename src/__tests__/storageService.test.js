import { storageService } from '../services/storageService';
import Cookies from 'js-cookie';

describe('Storage API Service Unit Tests (Cookies, Session, Local)', () => {
  beforeEach(() => {
    // Clear cookies and session storage between tests
    storageService.removeAuthToken();
    storageService.clearSession();
    storageService.clearDraftNote();
  });

  describe('Cookies API', () => {
    it('should set and get auth token in Cookies', () => {
      const token = 'sample_cookie_token_12345';
      storageService.setAuthToken(token, 7);
      expect(storageService.getAuthToken()).toBe(token);
    });

    it('should remove auth token from Cookies', () => {
      storageService.setAuthToken('token_to_remove', 1);
      storageService.removeAuthToken();
      expect(storageService.getAuthToken()).toBeNull();
    });

    it('should set and get remember me email in Cookies', () => {
      const testEmail = 'remember.me@fundoo.org';
      storageService.setRememberMe(testEmail, true);
      expect(storageService.getRememberedEmail()).toBe(testEmail);

      storageService.setRememberMe(testEmail, false);
      expect(storageService.getRememberedEmail()).toBe('');
    });
  });

  describe('Session Storage API', () => {
    it('should store and retrieve active session user', () => {
      const user = { id: 'u-1', name: 'Tester', email: 'test@fundoo.org' };
      storageService.setSessionUser(user);
      const retrieved = storageService.getSessionUser();
      expect(retrieved).toEqual(user);
    });

    it('should autosave and restore draft notes from Session Storage', () => {
      const draft = {
        title: 'Draft Title',
        description: 'Draft Description',
        color: '#FFF0DB'
      };
      storageService.saveDraftNote(draft);
      const retrievedDraft = storageService.getDraftNote();
      expect(retrievedDraft).toEqual(draft);

      storageService.clearDraftNote();
      expect(storageService.getDraftNote()).toBeNull();
    });

    it('should save and retrieve session view mode', () => {
      storageService.setSessionViewMode('list');
      expect(storageService.getSessionViewMode()).toBe('list');

      storageService.setSessionViewMode('grid');
      expect(storageService.getSessionViewMode()).toBe('grid');
    });
  });

  describe('Local Storage API', () => {
    it('should save and retrieve notes array', () => {
      const notes = [
        { id: '1', title: 'Persisted Note 1' },
        { id: '2', title: 'Persisted Note 2' }
      ];
      storageService.saveStoredNotes(notes);
      expect(storageService.getStoredNotes()).toEqual(notes);
    });
  });
});
