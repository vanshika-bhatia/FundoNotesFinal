import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { Lock, Mail, CheckCircle, Shield } from 'lucide-react';
import { loginSuccess, setAuthError } from '../../store/authSlice';
import { storageService } from '../../services/storageService';
import { INITIAL_USER } from '../../services/mockData';
import './Login.css';

/**
 * Login Page
 * Main Topic: React Router
 * Main Topic: Storage API like Cookies, Session Storage
 */
export const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const authError = useSelector((state) => state.auth.error);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);

  // Restore remembered email from Cookies on mount
  useEffect(() => {
    const rememberedEmail = storageService.getRememberedEmail();
    if (rememberedEmail) {
      setEmail(rememberedEmail);
      setRememberMe(true);
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      dispatch(setAuthError('Please fill in both email and password'));
      return;
    }

    // Check registered users or default user
    const users = storageService.getRegisteredUsers([INITIAL_USER]);
    const matchedUser = users.find((u) => u.email.toLowerCase() === email.trim().toLowerCase()) || {
      id: `user-${Date.now()}`,
      name: email.split('@')[0],
      email: email.trim()
    };

    const token = `jwt_token_${Date.now()}_${Math.random().toString(36).substring(2)}`;

    // Dispatch login success (saves token to Cookies & user to Session Storage)
    dispatch(
      loginSuccess({
        user: matchedUser,
        token,
        rememberMe
      })
    );

    navigate('/notes');
  };

  const handleQuickDemoLogin = () => {
    setEmail(INITIAL_USER.email);
    setPassword('fundoo123');
  };

  return (
    <div className="auth-page-container">
      <div className="auth-card">
        {/* Brand Header */}
        <div className="auth-brand">
          <svg viewBox="0 0 24 24" width="36" height="36" fill="#F4B400">
            <path d="M9 21c0 .55.45 1 1 1h4c.55 0 1-.45 1-1v-1H9v1zm3-19C8.14 2 5 5.14 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.86-3.14-7-7-7z" />
          </svg>
          <h2>FundooNotes</h2>
          <span className="auth-subtitle">Sign in to your account</span>
        </div>

        {authError && <div className="auth-error-alert">{authError}</div>}

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label htmlFor="login-email">Email</label>
            <div className="input-with-icon">
              <Mail size={18} className="input-icon" />
              <input
                id="login-email"
                type="email"
                placeholder="name@fundoo.org"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="login-password">Password</label>
            <div className="input-with-icon">
              <Lock size={18} className="input-icon" />
              <input
                id="login-password"
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-options-row">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              <span>Remember me (Cookie 30d)</span>
            </label>
            <button
              type="button"
              className="quick-demo-link"
              onClick={handleQuickDemoLogin}
            >
              Fill Demo User
            </button>
          </div>

          <button type="submit" className="auth-submit-btn">
            Sign In
          </button>
        </form>

        <div className="auth-card-footer">
          <p>
            Don't have an account? <Link to="/register">Create account</Link>
          </p>
          <div className="storage-tech-note">
            <Shield size={13} color="#1a73e8" />
            <span>Persisted with Cookies & Session Storage APIs</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
