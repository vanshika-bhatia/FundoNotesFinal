import React, { useState, useRef, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { User, X, Check, UserPlus, Shield } from 'lucide-react';
import Portal from './Portal';
import { addCollaborator, removeCollaborator, setCollaboratorModalNoteId } from '../../store/notesSlice';
import { INITIAL_COLLABORATORS_DIRECTORY } from '../../services/mockData';
import './CollaboratorModal.css';

/**
 * Requirement: FundooNotes UI - Collaborate the notes with users.
 * Sub-Topic: Portal (renders via ReactDOM.createPortal)
 * Sub-Topic: Refs (focuses email input automatically on open)
 */
export const CollaboratorModal = () => {
  const dispatch = useDispatch();
  const activeNoteId = useSelector((state) => state.notes.collaboratorModalNoteId);
  const note = useSelector((state) => state.notes.items.find((n) => n.id === activeNoteId));
  const currentUser = useSelector((state) => state.auth.currentUser) || {
    name: 'Fundoo Admin',
    email: 'admin@fundoo.org'
  };

  const [emailInput, setEmailInput] = useState('');
  const [inputError, setInputError] = useState('');
  const inputRef = useRef(null);

  // Sub-Topic: Refs - Auto focus the collaborator input when modal mounts
  useEffect(() => {
    if (activeNoteId && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [activeNoteId]);

  if (!activeNoteId || !note) {
    return null;
  }

  const existingCollaborators = note.collaborators || [];

  const handleClose = () => {
    setEmailInput('');
    setInputError('');
    dispatch(setCollaboratorModalNoteId(null));
  };

  const handleAdd = (collabToAdd) => {
    const email = (collabToAdd?.email || emailInput).trim();
    if (!email) return;

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setInputError('Please enter a valid email address');
      return;
    }

    // Check if already owner
    if (email.toLowerCase() === currentUser.email.toLowerCase()) {
      setInputError('This email is already the owner of the note');
      return;
    }

    // Check if already added
    if (existingCollaborators.some((c) => c.email.toLowerCase() === email.toLowerCase())) {
      setInputError('Collaborator already added');
      return;
    }

    const matchedDir = INITIAL_COLLABORATORS_DIRECTORY.find(
      (c) => c.email.toLowerCase() === email.toLowerCase()
    );

    const newCollaborator = {
      id: matchedDir ? matchedDir.id : `collab-${Date.now()}`,
      name: matchedDir ? matchedDir.name : email.split('@')[0],
      email: email,
      avatar: matchedDir?.avatar || null
    };

    dispatch(addCollaborator({ noteId: note.id, collaborator: newCollaborator }));
    setEmailInput('');
    setInputError('');
  };

  const handleRemove = (email) => {
    dispatch(removeCollaborator({ noteId: note.id, email }));
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAdd();
    } else if (e.key === 'Escape') {
      handleClose();
    }
  };

  return (
    <Portal>
      <div className="collaborator-modal-overlay" onClick={handleClose}>
        <div
          className="collaborator-modal-card"
          onClick={(e) => e.stopPropagation()}
          role="dialog"
          aria-modal="true"
        >
          {/* Modal Header */}
          <div className="collaborator-modal-header">
            <h3>Collaborators</h3>
            <button
              className="modal-icon-btn"
              onClick={handleClose}
              aria-label="Close modal"
              title="Close"
            >
              <X size={18} />
            </button>
          </div>

          <div className="collaborator-modal-body">
            {/* Note Preview Info */}
            <div className="collaborator-note-title">
              <strong>Note:</strong> {note.title || 'Untitled Note'}
            </div>

            {/* Owner Section */}
            <div className="collaborator-row owner-row">
              <div className="collab-avatar owner-avatar">
                {currentUser.avatar ? (
                  <img src={currentUser.avatar} alt={currentUser.name} />
                ) : (
                  currentUser.name.charAt(0).toUpperCase()
                )}
              </div>
              <div className="collab-info">
                <span className="collab-name">
                  {currentUser.name} <span className="owner-badge">Owner</span>
                </span>
                <span className="collab-email">{currentUser.email}</span>
              </div>
            </div>

            {/* Existing Collaborators List with React.Fragment explicitly used */}
            {existingCollaborators.length > 0 && (
              <div className="collaborator-list">
                {existingCollaborators.map((c) => (
                  <React.Fragment key={c.email}>
                    <div className="collaborator-row">
                      <div className="collab-avatar">
                        {c.avatar ? (
                          <img src={c.avatar} alt={c.name} />
                        ) : (
                          c.name.charAt(0).toUpperCase()
                        )}
                      </div>
                      <div className="collab-info">
                        <span className="collab-name">{c.name}</span>
                        <span className="collab-email">{c.email}</span>
                      </div>
                      <button
                        className="remove-collab-btn"
                        onClick={() => handleRemove(c.email)}
                        title="Remove collaborator"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  </React.Fragment>
                ))}
              </div>
            )}

            {/* Add Collaborator Input Section */}
            <div className="add-collaborator-input-wrapper">
              <div className="input-avatar-icon">
                <UserPlus size={18} />
              </div>
              <input
                ref={inputRef}
                type="email"
                className="collaborator-email-input"
                placeholder="Person or email to share with"
                value={emailInput}
                onChange={(e) => {
                  setEmailInput(e.target.value);
                  setInputError('');
                }}
                onKeyDown={handleKeyDown}
              />
              <button
                type="button"
                className="collab-add-inline-btn"
                onClick={() => handleAdd()}
                disabled={!emailInput.trim()}
              >
                <Check size={16} />
              </button>
            </div>

            {inputError && <div className="collab-error-text">{inputError}</div>}

            {/* Quick-suggest Team Members */}
            <div className="collab-suggest-box">
              <span className="suggest-label">Quick invite from directory:</span>
              <div className="suggest-chips">
                {INITIAL_COLLABORATORS_DIRECTORY.map((s) => {
                  const isAdded = existingCollaborators.some(
                    (c) => c.email.toLowerCase() === s.email.toLowerCase()
                  );
                  return (
                    <button
                      key={s.id}
                      type="button"
                      className={`suggest-chip ${isAdded ? 'chip-added' : ''}`}
                      disabled={isAdded}
                      onClick={() => handleAdd(s)}
                      title={s.email}
                    >
                      {s.name} {isAdded && '✓'}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Modal Footer */}
          <div className="collaborator-modal-footer">
            <button className="collab-footer-btn cancel-btn" onClick={handleClose}>
              Cancel
            </button>
            <button className="collab-footer-btn save-btn" onClick={handleClose}>
              Done
            </button>
          </div>
        </div>
      </div>
    </Portal>
  );
};

export default CollaboratorModal;
