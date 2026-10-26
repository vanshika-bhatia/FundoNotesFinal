import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import {
  Pin,
  Palette,
  UserPlus,
  Tag,
  Bell,
  Archive,
  ArchiveRestore,
  Trash2,
  RotateCcw,
  X,
  Users
} from 'lucide-react';
import {
  pinNote,
  archiveNote,
  trashNote,
  restoreNote,
  permanentDeleteNote,
  setNoteColor,
  removeLabelFromNote,
  setNoteReminder,
  setActiveNoteForModal,
  setCollaboratorModalNoteId
} from '../../store/notesSlice';
import ColorPalette from '../Common/ColorPalette';
import ReminderPicker from '../Common/ReminderPicker';
import './NoteCard.css';

/**
 * NoteCard Component
 * Requirement: FundooNotes UI - Collaborate the notes with users, Labels
 * Main Topic: Fragments (React.Fragment with keys for collaborator list & labels)
 * Main Topic: State management using Redux
 */
export const NoteCard = ({ note, viewMode = 'grid' }) => {
  const dispatch = useDispatch();
  const [showColorPalette, setShowColorPalette] = useState(false);
  const [showReminderPicker, setShowReminderPicker] = useState(false);

  const handleCardClick = (e) => {
    // If not clicking an interactive action button, open edit modal
    if (!note.isTrash) {
      dispatch(setActiveNoteForModal(note.id));
    }
  };

  const handlePin = (e) => {
    e.stopPropagation();
    dispatch(pinNote(note.id));
  };

  const handleArchive = (e) => {
    e.stopPropagation();
    dispatch(archiveNote(note.id));
  };

  const handleTrash = (e) => {
    e.stopPropagation();
    dispatch(trashNote(note.id));
  };

  const handleRestore = (e) => {
    e.stopPropagation();
    dispatch(restoreNote(note.id));
  };

  const handlePermanentDelete = (e) => {
    e.stopPropagation();
    dispatch(permanentDeleteNote(note.id));
  };

  const handleOpenCollaborator = (e) => {
    e.stopPropagation();
    // Open collaborator modal via Portal
    dispatch(setCollaboratorModalNoteId(note.id));
  };

  const handleColorSelect = (hex) => {
    dispatch(setNoteColor({ id: note.id, color: hex }));
    setShowColorPalette(false);
  };

  const handleRemoveLabel = (e, labelName) => {
    e.stopPropagation();
    dispatch(removeLabelFromNote({ noteId: note.id, label: labelName }));
  };

  const handleRemoveReminder = (e) => {
    e.stopPropagation();
    dispatch(setNoteReminder({ noteId: note.id, reminder: null }));
  };

  const collaborators = note.collaborators || [];
  const labels = note.labels || [];

  return (
    <div
      className={`note-card ${viewMode === 'list' ? 'list-mode' : 'grid-mode'}`}
      style={{ backgroundColor: note.color || '#FFFFFF' }}
      onClick={handleCardClick}
      data-testid={`note-card-${note.id}`}
    >
      {/* Pin button (hidden in trash) */}
      {!note.isTrash && (
        <button
          type="button"
          className={`card-pin-btn ${note.isPinned ? 'pinned' : ''}`}
          onClick={handlePin}
          title={note.isPinned ? 'Unpin note' : 'Pin note'}
        >
          <Pin size={17} fill={note.isPinned ? 'currentColor' : 'none'} />
        </button>
      )}

      {/* Title */}
      {note.title && <h4 className="note-card-title">{note.title}</h4>}

      {/* Description */}
      {note.description && (
        <p className="note-card-desc">{note.description}</p>
      )}

      {/* Badges Section: Reminder, Labels, Collaborators */}
      <div className="note-card-badges">
        {/* Reminder chip */}
        {note.reminder && (
          <span className="card-badge reminder">
            <Bell size={11} /> {note.reminder}
            {!note.isTrash && (
              <button
                type="button"
                className="badge-remove"
                onClick={handleRemoveReminder}
                title="Remove reminder"
              >
                <X size={10} />
              </button>
            )}
          </span>
        )}

        {/* Labels chips with explicit React.Fragment and keys */}
        {labels.map((lbl) => (
          <React.Fragment key={lbl}>
            <span className="card-badge label">
              <Tag size={11} /> {lbl}
              {!note.isTrash && (
                <button
                  type="button"
                  className="badge-remove"
                  onClick={(e) => handleRemoveLabel(e, lbl)}
                  title="Remove label"
                >
                  <X size={10} />
                </button>
              )}
            </span>
          </React.Fragment>
        ))}

        {/* Collaborators row indicator on Note Card (Requirement: Collaborate notes with users) */}
        {collaborators.length > 0 && (
          <div
            className="collaborator-avatars-row"
            onClick={handleOpenCollaborator}
            title={`${collaborators.length} collaborator(s). Click to manage.`}
          >
            {collaborators.slice(0, 3).map((collab) => (
              <React.Fragment key={collab.email}>
                <div className="card-collab-avatar" title={`${collab.name} (${collab.email})`}>
                  {collab.avatar ? (
                    <img src={collab.avatar} alt={collab.name} />
                  ) : (
                    collab.name.charAt(0).toUpperCase()
                  )}
                </div>
              </React.Fragment>
            ))}
            {collaborators.length > 3 && (
              <div className="card-collab-more">+{collaborators.length - 3}</div>
            )}
          </div>
        )}
      </div>

      {/* Action Toolbar on Hover */}
      <div className="note-card-toolbar" onClick={(e) => e.stopPropagation()}>
        {!note.isTrash ? (
          <>
            {/* Reminder */}
            <div className="action-popover-wrapper">
              <button
                type="button"
                className="card-action-btn"
                title="Remind me"
                onClick={(e) => {
                  e.stopPropagation();
                  setShowReminderPicker(!showReminderPicker);
                  setShowColorPalette(false);
                }}
              >
                <Bell size={15} />
              </button>
              {showReminderPicker && (
                <ReminderPicker
                  onSelect={(rem) => {
                    dispatch(setNoteReminder({ noteId: note.id, reminder: rem }));
                    setShowReminderPicker(false);
                  }}
                  onClose={() => setShowReminderPicker(false)}
                />
              )}
            </div>

            {/* Collaborator (Collaborate notes with users) */}
            <button
              type="button"
              className="card-action-btn"
              title="Collaborator"
              onClick={handleOpenCollaborator}
            >
              <UserPlus size={15} />
            </button>

            {/* Color Palette */}
            <div className="action-popover-wrapper">
              <button
                type="button"
                className="card-action-btn"
                title="Change color"
                onClick={(e) => {
                  e.stopPropagation();
                  setShowColorPalette(!showColorPalette);
                  setShowReminderPicker(false);
                }}
              >
                <Palette size={15} />
              </button>
              {showColorPalette && (
                <ColorPalette
                  activeColor={note.color}
                  onSelect={handleColorSelect}
                  onClose={() => setShowColorPalette(false)}
                />
              )}
            </div>

            {/* Archive / Unarchive */}
            <button
              type="button"
              className="card-action-btn"
              title={note.isArchived ? 'Unarchive' : 'Archive'}
              onClick={handleArchive}
            >
              <Archive size={15} />
            </button>

            {/* Trash */}
            <button
              type="button"
              className="card-action-btn"
              title="Delete note"
              onClick={handleTrash}
            >
              <Trash2 size={15} />
            </button>
          </>
        ) : (
          /* Trash View Actions: Restore or Delete Forever */
          <div className="trash-card-actions">
            <button
              type="button"
              className="card-action-btn"
              title="Restore"
              onClick={handleRestore}
            >
              <RotateCcw size={15} />
            </button>
            <button
              type="button"
              className="card-action-btn danger"
              title="Delete forever"
              onClick={handlePermanentDelete}
            >
              <Trash2 size={15} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default NoteCard;
