import authReducer, {
  loginSuccess,
  registerSuccess,
  logout,
  setAuthError,
  setAuthLoading
} from '../store/authSlice';

describe('Auth Redux Slice Unit Tests', () => {
  const initialAuthState = {
    isAuthenticated: false,
    currentUser: null,
    token: null,
    error: null,
    loading: false
  };

  it('should handle loginSuccess and authenticate', () => {
    const user = { id: 'u10', name: 'John Doe', email: 'john@fundoo.org' };
    const token = 'jwt-sample-token-123';

    const state = authReducer(
      initialAuthState,
      loginSuccess({ user, token, rememberMe: true })
    );

    expect(state.isAuthenticated).toBe(true);
    expect(state.currentUser).toEqual(user);
    expect(state.token).toBe(token);
    expect(state.error).toBeNull();
  });

  it('should handle registerSuccess', () => {
    const user = { id: 'u11', name: 'New User', email: 'new@fundoo.org' };
    const token = 'jwt-new-token';

    const state = authReducer(initialAuthState, registerSuccess({ user, token }));
    expect(state.isAuthenticated).toBe(true);
    expect(state.currentUser).toEqual(user);
    expect(state.token).toBe(token);
  });

  it('should handle logout and reset auth state', () => {
    const loggedInState = {
      isAuthenticated: true,
      currentUser: { id: 'u10', email: 'john@fundoo.org' },
      token: 'token',
      error: null,
      loading: false
    };

    const state = authReducer(loggedInState, logout());
    expect(state.isAuthenticated).toBe(false);
    expect(state.currentUser).toBeNull();
    expect(state.token).toBeNull();
  });

  it('should handle setAuthError and setAuthLoading', () => {
    const errorState = authReducer(initialAuthState, setAuthError('Invalid credentials'));
    expect(errorState.error).toBe('Invalid credentials');

    const loadingState = authReducer(initialAuthState, setAuthLoading(true));
    expect(loadingState.loading).toBe(true);
  });
});
