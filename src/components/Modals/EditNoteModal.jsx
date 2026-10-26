import React, { useState, useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Pin, Palette, UserPlus, Tag, Bell, Archive, Trash2, X, Check } from 'lucide-react';
import Portal from './Portal';
import {
  updateNote,
  archiveNote,
  pinNote,
  trashNote,
  setNoteColor,
  setActiveNoteForModal,
  setCollaboratorModalNoteId
} from '../../store/notesSlice';
import { NOTE_COLORS } from '../../services/mockData';
import ColorPalette from '../Common/ColorPalette';
import ReminderPicker from '../Common/ReminderPicker';
import './EditNoteModal.css';

/**
 * EditNoteModal: Full-featured Google Keep style note editor
 * Sub-Topic: Portal (renders using Portal component into #portal-root)
 * Sub-Topic: Refs (auto-focus and click outside)
 */
export const EditNoteModal = () => {
  const dispatch = useDispatch();
  const activeNoteId = useSelector((state) => state.notes.activeNoteIdForModal);
  const note = useSelector((state) => state.notes.items.find((n) => n.id === activeNoteId));
  const allLabels = useSelector((state) => state.labels.items);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [color, setColor] = useState('#FFFFFF');
  const [showColorPalette, setShowColorPalette] = useState(false);
  const [showReminderPicker, setShowReminderPicker] = useState(false);
  const [showLabelMenu, setShowLabelMenu] = useState(false);

  const modalRef = useRef(null);

  useEffect(() => {
    if (note) {
      setTitle(note.title || '');
      setDescription(note.description || '');
      setColor(note.color || '#FFFFFF');
    }
  }, [note]);

  if (!activeNoteId || !note) {
    return null;
  }

  const handleClose = () => {
    // Save any pending changes
    if (title !== note.title || description !== note.description || color !== note.color) {
      dispatch(
        updateNote({
          id: note.id,
          title,
          description,
          color
        })
      );
    }
    dispatch(setActiveNoteForModal(null));
  };

  const handleColorSelect = (hex) => {
    setColor(hex);
    dispatch(setNoteColor({ id: note.id, color: hex }));
    setShowColorPalette(false);
  };

  const handleTogglePin = () => {
    dispatch(pinNote(note.id));
  };

  const handleToggleArchive = () => {
    dispatch(archiveNote(note.id));
    handleClose();
  };

  const handleTrash = () => {
    dispatch(trashNote(note.id));
    handleClose();
  };

  const handleOpenCollaborator = () => {
    dispatch(setCollaboratorModalNoteId(note.id));
  };

  const handleToggleLabel = (labelName) => {
    const currentLabels = note.labels || [];
    const updatedLabels = currentLabels.includes(labelName)
      ? currentLabels.filter((l) => l !== labelName)
      : [...currentLabels, labelName];

    dispatch(updateNote({ id: note.id, labels: updatedLabels }));
  };

  const handleSetReminder = (remString) => {
    dispatch(updateNote({ id: note.id, reminder: remString }));
    setShowReminderPicker(false);
  };

  return (
    <Portal>
      <div className="edit-modal-overlay" onClick={handleClose}>
        <div
          ref={modalRef}
          className="edit-modal-card"
          style={{ backgroundColor: color }}
          onClick={(e) => e.stopPropagation()}
          role="dialog"
          aria-modal="true"
        >
          {/* Header with Title and Pin */}
          <div className="edit-modal-header">
            <input
              type="text"
              className="edit-modal-title-input"
              placeholder="Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <button
              className={`icon-btn pin-btn ${note.isPinned ? 'pinned' : ''}`}
              onClick={handleTogglePin}
              title={note.isPinned ? 'Unpin note' : 'Pin note'}
            >
              <Pin size={18} fill={note.isPinned ? 'currentColor' : 'none'} />
            </button>
          </div>

          {/* Description Textarea */}
          <div className="edit-modal-content">
            <textarea
              className="edit-modal-desc-input"
              placeholder="Note"
              rows={5}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />

            {/* Note Badges: Reminder, Labels, Collaborators */}
            <div className="edit-modal-chips">
              {note.reminder && (
                <span className="modal-chip reminder-chip">
                  <Bell size={12} /> {note.reminder}
                  <button
                    className="chip-remove-btn"
                    onClick={() => handleSetReminder(null)}
                    title="Remove reminder"
                  >
                    <X size={10} />
                  </button>
                </span>
              )}

              {note.labels &&
                note.labels.map((lbl) => (
                  <span key={lbl} className="modal-chip label-chip">
                    <Tag size={12} /> {lbl}
                    <button
                      className="chip-remove-btn"
                      onClick={() => handleToggleLabel(lbl)}
                      title="Remove label"
                    >
                      <X size={10} />
                    </button>
                  </span>
                ))}
            </div>

            {/* Collaborators row preview */}
            {note.collaborators && note.collaborators.length > 0 && (
              <div className="modal-collab-summary" onClick={handleOpenCollaborator}>
                <span className="collab-summary-label">Collaborators:</span>
                <div className="collab-avatar-stack">
                  {note.collaborators.map((c) => (
                    <div key={c.email} className="mini-collab-avatar" title={c.email}>
                      {c.name.charAt(0).toUpperCase()}
                    </div>
                  ))}
                  <button className="add-more-collab-btn" title="Manage collaborators">
                    <UserPlus size={12} />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Action Toolbar */}
          <div className="edit-modal-actions">
            <div className="action-buttons-group">
              {/* Reminder Picker Trigger */}
              <div className="action-popover-wrapper">
                <button
                  type="button"
                  className="icon-btn"
                  title="Remind me"
                  onClick={() => {
                    setShowReminderPicker(!showReminderPicker);
                    setShowColorPalette(false);
                    setShowLabelMenu(false);
                  }}
                >
                  <Bell size={16} />
                </button>
                {showReminderPicker && (
                  <ReminderPicker
                    onSelect={handleSetReminder}
                    onClose={() => setShowReminderPicker(false)}
                  />
                )}
              </div>

              {/* Collaborator Trigger */}
              <button
                type="button"
                className="icon-btn"
                title="Collaborator"
                onClick={handleOpenCollaborator}
              >
                <UserPlus size={16} />
              </button>

              {/* Color Palette Trigger */}
              <div className="action-popover-wrapper">
                <button
                  type="button"
                  className="icon-btn"
                  title="Background options"
                  onClick={() => {
                    setShowColorPalette(!showColorPalette);
                    setShowReminderPicker(false);
                    setShowLabelMenu(false);
                  }}
                >
                  <Palette size={16} />
                </button>
                {showColorPalette && (
                  <ColorPalette
                    activeColor={color}
                    onSelect={handleColorSelect}
                    onClose={() => setShowColorPalette(false)}
                  />
                )}
              </div>

              {/* Archive Trigger */}
              <button
                type="button"
                className="icon-btn"
                title={note.isArchived ? 'Unarchive' : 'Archive'}
                onClick={handleToggleArchive}
              >
                <Archive size={16} />
              </button>

              {/* Label Menu Trigger */}
              <div className="action-popover-wrapper">
                <button
                  type="button"
                  className="icon-btn"
                  title="Change labels"
                  onClick={() => {
                    setShowLabelMenu(!showLabelMenu);
                    setShowColorPalette(false);
                    setShowReminderPicker(false);
                  }}
                >
                  <Tag size={16} />
                </button>
                {showLabelMenu && (
                  <div className="label-dropdown-menu">
                    <div className="label-menu-title">Label note</div>
                    {allLabels.map((lbl) => {
                      const isChecked = note.labels && note.labels.includes(lbl.name);
                      return (
                        <label key={lbl.id} className="label-menu-item">
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => handleToggleLabel(lbl.name)}
                          />
                          <span>{lbl.name}</span>
                        </label>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Delete / Trash */}
              <button
                type="button"
                className="icon-btn"
                title="Delete note"
                onClick={handleTrash}
              >
                <Trash2 size={16} />
              </button>
            </div>

            <button className="edit-modal-close-btn" onClick={handleClose}>
              Close
            </button>
          </div>
        </div>
      </div>
    </Portal>
  );
};

export default EditNoteModal;
