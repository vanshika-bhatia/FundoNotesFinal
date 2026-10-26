import React, { useState, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {
  Menu,
  Grid,
  List,
  Activity,
  Database,
  RefreshCw,
  LogOut,
  User,
  ShieldCheck
} from 'lucide-react';
import SearchBar from './SearchBar';
import {
  toggleSidebar,
  toggleViewMode,
  toggleProfilerHUD,
  toggleStorageModal
} from '../../store/uiSlice';
import { logout } from '../../store/authSlice';
import { useClickOutside } from '../../hooks/useClickOutside';
import './Header.css';

export const Header = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const isSidebarOpen = useSelector((state) => state.ui.isSidebarOpen);
  const viewMode = useSelector((state) => state.ui.viewMode);
  const showProfilerHUD = useSelector((state) => state.ui.showProfilerHUD);
  const currentUser = useSelector((state) => state.auth.currentUser) || {
    name: 'Fundoo Admin',
    email: 'admin@fundoo.org'
  };

  const [showUserDropdown, setShowUserDropdown] = useState(false);
  const userMenuRef = useRef(null);

  useClickOutside(userMenuRef, () => setShowUserDropdown(false), showUserDropdown);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  const handleRefresh = () => {
    window.location.reload();
  };

  return (
    <header className="fundoo-header">
      {/* Left Section: Menu & Brand */}
      <div className="header-left">
        <button
          className="header-icon-btn menu-btn"
          onClick={() => dispatch(toggleSidebar())}
          aria-label="Toggle Navigation Drawer"
          title="Main menu"
        >
          <Menu size={20} />
        </button>

        <div className="header-brand" onClick={() => navigate('/notes')}>
          <div className="fundoo-logo-icon">
            <svg viewBox="0 0 24 24" width="28" height="28" fill="#F4B400">
              <path d="M9 21c0 .55.45 1 1 1h4c.55 0 1-.45 1-1v-1H9v1zm3-19C8.14 2 5 5.14 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.86-3.14-7-7-7z" />
            </svg>
          </div>
          <span className="brand-title">Fundoo</span>
          <span className="brand-subtitle">Notes</span>
        </div>
      </div>

      {/* Middle Section: Search Bar */}
      <div className="header-center">
        <SearchBar />
      </div>

      {/* Right Section: Tool toggles, Profiler HUD, Storage API, View Mode & Profile */}
      <div className="header-right">
        {/* Refresh button */}
        <button
          className="header-icon-btn"
          onClick={handleRefresh}
          title="Refresh Notes"
        >
          <RefreshCw size={18} />
        </button>

        {/* View Mode Toggle: Grid vs List */}
        <button
          className="header-icon-btn"
          onClick={() => dispatch(toggleViewMode())}
          title={viewMode === 'grid' ? 'List view' : 'Grid view'}
        >
          {viewMode === 'grid' ? <List size={20} /> : <Grid size={20} />}
        </button>

        {/* Profiler HUD Toggle (Sub-topic: Profiler) */}
        <button
          className={`header-icon-btn badge-btn ${showProfilerHUD ? 'active' : ''}`}
          onClick={() => dispatch(toggleProfilerHUD())}
          title="Toggle React Profiler HUD"
        >
          <Activity size={18} />
          <span className="btn-tag">Profiler</span>
        </button>

        {/* Storage API Diagnostics Toggle (Main topic: Storage API) */}
        <button
          className="header-icon-btn badge-btn"
          onClick={() => dispatch(toggleStorageModal())}
          title="Inspect Cookies & Session Storage"
        >
          <Database size={18} />
          <span className="btn-tag">Storage</span>
        </button>

        {/* User Profile Avatar with dropdown */}
        <div className="user-profile-wrapper" ref={userMenuRef}>
          <button
            className="user-avatar-btn"
            onClick={() => setShowUserDropdown(!showUserDropdown)}
            title={`Account: ${currentUser.email}`}
          >
            {currentUser.avatar ? (
              <img src={currentUser.avatar} alt={currentUser.name} />
            ) : (
              currentUser.name.charAt(0).toUpperCase()
            )}
          </button>

          {showUserDropdown && (
            <div className="user-dropdown-card">
              <div className="user-dropdown-header">
                <div className="dropdown-avatar">
                  {currentUser.avatar ? (
                    <img src={currentUser.avatar} alt={currentUser.name} />
                  ) : (
                    currentUser.name.charAt(0).toUpperCase()
                  )}
                </div>
                <div className="dropdown-info">
                  <strong>{currentUser.name}</strong>
                  <span>{currentUser.email}</span>
                </div>
              </div>

              <div className="user-dropdown-meta">
                <div className="storage-badge-info">
                  <ShieldCheck size={14} color="#34a853" />
                  <span>Authenticated via Cookies & Session Storage</span>
                </div>
              </div>

              <div className="user-dropdown-actions">
                <button className="dropdown-action-btn" onClick={handleLogout}>
                  <LogOut size={16} /> Sign out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
