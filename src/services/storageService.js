/**
 * Storage API Service
 * Handles Cookies, Session Storage, and Local Storage APIs
 * 
 * - Cookies: Stores authentication tokens, session identifiers, and user preferences with expiration.
 * - Session Storage: Stores active user session metadata, search state, and note draft autosave.
 * - Local Storage: Stores fallback persistent database of notes, labels, and registered users.
 */
import Cookies from 'js-cookie';

const COOKIE_AUTH_TOKEN = 'fundoo_auth_token';
const COOKIE_USER_EMAIL = 'fundoo_user_email';
const COOKIE_REMEMBER_ME = 'fundoo_remember_me';

const SESSION_USER_KEY = 'fundoo_session_user';
const SESSION_DRAFT_NOTE_KEY = 'fundoo_draft_note';
const SESSION_VIEW_MODE_KEY = 'fundoo_view_mode';

const LOCAL_NOTES_KEY = 'fundoo_notes_db';
const LOCAL_LABELS_KEY = 'fundoo_labels_db';
const LOCAL_USERS_KEY = 'fundoo_users_db';

export const storageService = {
  // ==========================================
  // 1. COOKIES API
  // ==========================================
  setAuthToken(token, days = 7) {
    if (typeof document === 'undefined') return;
    Cookies.set(COOKIE_AUTH_TOKEN, token, {
      expires: days,
      sameSite: 'Lax',
      secure: window.location.protocol === 'https:'
    });
  },

  getAuthToken() {
    if (typeof document === 'undefined') return null;
    return Cookies.get(COOKIE_AUTH_TOKEN) || null;
  },

  removeAuthToken() {
    if (typeof document === 'undefined') return;
    Cookies.remove(COOKIE_AUTH_TOKEN);
    Cookies.remove(COOKIE_USER_EMAIL);
  },

  setRememberMe(email, remember) {
    if (typeof document === 'undefined') return;
    if (remember) {
      Cookies.set(COOKIE_REMEMBER_ME, 'true', { expires: 30 });
      Cookies.set(COOKIE_USER_EMAIL, email, { expires: 30 });
    } else {
      Cookies.remove(COOKIE_REMEMBER_ME);
      Cookies.remove(COOKIE_USER_EMAIL);
    }
  },

  getRememberedEmail() {
    if (typeof document === 'undefined') return '';
    return Cookies.get(COOKIE_USER_EMAIL) || '';
  },

  getAllCookies() {
    if (typeof document === 'undefined') return {};
    return Cookies.get();
  },

  // ==========================================
  // 2. SESSION STORAGE API
  // ==========================================
  setSessionUser(user) {
    if (typeof window === 'undefined' || !window.sessionStorage) return;
    window.sessionStorage.setItem(SESSION_USER_KEY, JSON.stringify(user));
  },

  getSessionUser() {
    if (typeof window === 'undefined' || !window.sessionStorage) return null;
    try {
      const data = window.sessionStorage.getItem(SESSION_USER_KEY);
      return data ? JSON.parse(data) : null;
    } catch {
      return null;
    }
  },

  clearSession() {
    if (typeof window === 'undefined' || !window.sessionStorage) return;
    window.sessionStorage.removeItem(SESSION_USER_KEY);
    window.sessionStorage.removeItem(SESSION_DRAFT_NOTE_KEY);
  },

  saveDraftNote(draft) {
    if (typeof window === 'undefined' || !window.sessionStorage) return;
    window.sessionStorage.setItem(SESSION_DRAFT_NOTE_KEY, JSON.stringify(draft));
  },

  getDraftNote() {
    if (typeof window === 'undefined' || !window.sessionStorage) return null;
    try {
      const draft = window.sessionStorage.getItem(SESSION_DRAFT_NOTE_KEY);
      return draft ? JSON.parse(draft) : null;
    } catch {
      return null;
    }
  },

  clearDraftNote() {
    if (typeof window === 'undefined' || !window.sessionStorage) return;
    window.sessionStorage.removeItem(SESSION_DRAFT_NOTE_KEY);
  },

  setSessionViewMode(mode) {
    if (typeof window === 'undefined' || !window.sessionStorage) return;
    window.sessionStorage.setItem(SESSION_VIEW_MODE_KEY, mode);
  },

  getSessionViewMode() {
    if (typeof window === 'undefined' || !window.sessionStorage) return 'grid';
    return window.sessionStorage.getItem(SESSION_VIEW_MODE_KEY) || 'grid';
  },

  getAllSessionStorage() {
    if (typeof window === 'undefined' || !window.sessionStorage) return {};
    const items = {};
    for (let i = 0; i < window.sessionStorage.length; i++) {
      const key = window.sessionStorage.key(i);
      items[key] = window.sessionStorage.getItem(key);
    }
    return items;
  },

  // ==========================================
  // 3. LOCAL STORAGE API (Persistent Store)
  // ==========================================
  getStoredNotes(fallbackNotes = []) {
    if (typeof window === 'undefined' || !window.localStorage) return fallbackNotes;
    try {
      const data = window.localStorage.getItem(LOCAL_NOTES_KEY);
      return data ? JSON.parse(data) : fallbackNotes;
    } catch {
      return fallbackNotes;
    }
  },

  saveStoredNotes(notes) {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(LOCAL_NOTES_KEY, JSON.stringify(notes));
  },

  getStoredLabels(fallbackLabels = []) {
    if (typeof window === 'undefined' || !window.localStorage) return fallbackLabels;
    try {
      const data = window.localStorage.getItem(LOCAL_LABELS_KEY);
      return data ? JSON.parse(data) : fallbackLabels;
    } catch {
      return fallbackLabels;
    }
  },

  saveStoredLabels(labels) {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(LOCAL_LABELS_KEY, JSON.stringify(labels));
  },

  getRegisteredUsers(fallbackUsers = []) {
    if (typeof window === 'undefined' || !window.localStorage) return fallbackUsers;
    try {
      const data = window.localStorage.getItem(LOCAL_USERS_KEY);
      return data ? JSON.parse(data) : fallbackUsers;
    } catch {
      return fallbackUsers;
    }
  },

  saveRegisteredUsers(users) {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(LOCAL_USERS_KEY, JSON.stringify(users));
  },

  getAllLocalStorage() {
    if (typeof window === 'undefined' || !window.localStorage) return {};
    const items = {};
    for (let i = 0; i < window.localStorage.length; i++) {
      const key = window.localStorage.key(i);
      items[key] = window.localStorage.getItem(key);
    }
    return items;
  }
};
