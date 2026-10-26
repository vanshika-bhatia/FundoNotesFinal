import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Database, Cookie, HardDrive, RefreshCw, Trash2, X, CheckCircle } from 'lucide-react';
import Portal from './Portal';
import { toggleStorageModal } from '../../store/uiSlice';
import { storageService } from '../../services/storageService';
import './StorageDiagnosticsModal.css';

/**
 * Main Topic: Storage API like Cookies, Session Storage
 * Interactive diagnostics inspector for Cookies, Session Storage, and Local Storage.
 */
export const StorageDiagnosticsModal = () => {
  const dispatch = useDispatch();
  const isOpen = useSelector((state) => state.ui.showStorageModal);

  const [activeTab, setActiveTab] = useState('cookies');
  const [cookiesData, setCookiesData] = useState({});
  const [sessionData, setSessionData] = useState({});
  const [localData, setLocalData] = useState({});
  const [statusMsg, setStatusMsg] = useState('');

  const refreshStorageData = () => {
    setCookiesData(storageService.getAllCookies());
    setSessionData(storageService.getAllSessionStorage());
    setLocalData(storageService.getAllLocalStorage());
  };

  useEffect(() => {
    if (isOpen) {
      refreshStorageData();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleClose = () => {
    dispatch(toggleStorageModal());
  };

  const handleClearSession = () => {
    storageService.clearSession();
    refreshStorageData();
    setStatusMsg('Session Storage cleared successfully');
    setTimeout(() => setStatusMsg(''), 3000);
  };

  const handleClearDraft = () => {
    storageService.clearDraftNote();
    refreshStorageData();
    setStatusMsg('Draft Note in Session Storage cleared');
    setTimeout(() => setStatusMsg(''), 3000);
  };

  return (
    <Portal>
      <div className="storage-modal-overlay" onClick={handleClose}>
        <div
          className="storage-modal-card"
          onClick={(e) => e.stopPropagation()}
          role="dialog"
          aria-modal="true"
        >
          {/* Header */}
          <div className="storage-modal-header">
            <div className="storage-header-title">
              <Database size={20} className="storage-header-icon" />
              <h3>Storage API Inspector</h3>
            </div>
            <button className="modal-icon-btn" onClick={handleClose} title="Close">
              <X size={18} />
            </button>
          </div>

          {/* Navigation Tabs */}
          <div className="storage-tabs-bar">
            <button
              className={`storage-tab ${activeTab === 'cookies' ? 'active' : ''}`}
              onClick={() => setActiveTab('cookies')}
            >
              <Cookie size={16} />
              <span>Cookies ({Object.keys(cookiesData).length})</span>
            </button>

            <button
              className={`storage-tab ${activeTab === 'session' ? 'active' : ''}`}
              onClick={() => setActiveTab('session')}
            >
              <HardDrive size={16} />
              <span>Session Storage ({Object.keys(sessionData).length})</span>
            </button>

            <button
              className={`storage-tab ${activeTab === 'local' ? 'active' : ''}`}
              onClick={() => setActiveTab('local')}
            >
              <Database size={16} />
              <span>Local Storage ({Object.keys(localData).length})</span>
            </button>
          </div>

          {/* Body */}
          <div className="storage-modal-body">
            {statusMsg && (
              <div className="storage-status-banner">
                <CheckCircle size={14} /> {statusMsg}
              </div>
            )}

            {/* TAB 1: COOKIES */}
            {activeTab === 'cookies' && (
              <div className="storage-tab-content">
                <div className="storage-desc">
                  <strong>Cookies API:</strong> Used for <code>fundoo_auth_token</code> (session expiry & auto-login) and remember-me preferences via <code>js-cookie</code>.
                </div>
                {Object.keys(cookiesData).length === 0 ? (
                  <div className="empty-storage-msg">No active cookies found.</div>
                ) : (
                  <table className="storage-table">
                    <thead>
                      <tr>
                        <th>Cookie Key</th>
                        <th>Value</th>
                      </tr>
                    </thead>
                    <tbody>
                      {Object.entries(cookiesData).map(([key, val]) => (
                        <tr key={key}>
                          <td className="key-cell">{key}</td>
                          <td className="val-cell">{val}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            )}

            {/* TAB 2: SESSION STORAGE */}
            {activeTab === 'session' && (
              <div className="storage-tab-content">
                <div className="storage-desc">
                  <strong>Session Storage API:</strong> Used for current user session metadata, active draft note autosave in "Take a Note", and session view preference.
                </div>
                <div className="storage-actions-strip">
                  <button className="storage-action-btn" onClick={handleClearDraft}>
                    Clear Autosaved Draft
                  </button>
                  <button className="storage-action-btn danger" onClick={handleClearSession}>
                    Clear Session Storage
                  </button>
                </div>
                {Object.keys(sessionData).length === 0 ? (
                  <div className="empty-storage-msg">Session Storage is currently empty.</div>
                ) : (
                  <table className="storage-table">
                    <thead>
                      <tr>
                        <th>Session Key</th>
                        <th>Stored Payload</th>
                      </tr>
                    </thead>
                    <tbody>
                      {Object.entries(sessionData).map(([key, val]) => (
                        <tr key={key}>
                          <td className="key-cell">{key}</td>
                          <td className="val-cell">
                            <code>{val}</code>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            )}

            {/* TAB 3: LOCAL STORAGE */}
            {activeTab === 'local' && (
              <div className="storage-tab-content">
                <div className="storage-desc">
                  <strong>Local Storage API:</strong> Persistent client-side cache for Fundoo notes, custom labels, and mock user credentials across browser restarts.
                </div>
                {Object.keys(localData).length === 0 ? (
                  <div className="empty-storage-msg">Local Storage is empty.</div>
                ) : (
                  <table className="storage-table">
                    <thead>
                      <tr>
                        <th>Storage Key</th>
                        <th>Data Size</th>
                      </tr>
                    </thead>
                    <tbody>
                      {Object.entries(localData).map(([key, val]) => (
                        <tr key={key}>
                          <td className="key-cell">{key}</td>
                          <td className="val-cell">
                            {(val.length / 1024).toFixed(2)} KB
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="storage-modal-footer">
            <button className="refresh-btn" onClick={refreshStorageData}>
              <RefreshCw size={14} /> Refresh Inspection
            </button>
            <button className="close-btn" onClick={handleClose}>
              Close
            </button>
          </div>
        </div>
      </div>
    </Portal>
  );
};

export default StorageDiagnosticsModal;
