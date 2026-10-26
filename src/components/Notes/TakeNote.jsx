import React, { useState, useRef, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  Pin,
  Palette,
  UserPlus,
  Tag,
  Bell,
  Archive,
  Check,
  X,
  Image,
  CheckSquare
} from 'lucide-react';
import { addNote, setCollaboratorModalNoteId } from '../../store/notesSlice';
import { updateProfilerMetrics } from '../../store/uiSlice';
import { storageService } from '../../services/storageService';
import { useClickOutside } from '../../hooks/useClickOutside';
import ColorPalette from '../Common/ColorPalette';
import ReminderPicker from '../Common/ReminderPicker';
import './TakeNote.css';

/**
 * TakeNote Component
 * Main Topic: State management using Redux
 * Main Topic: Storage API - Session Storage (Draft autosave & recovery)
 * Sub-Topic: Refs (focus input and click-outside collapse)
 * Sub-Topic: Profiler (<React.Profiler id="TakeNoteProfiler">)
 */
export const TakeNote = () => {
  const dispatch = useDispatch();
  const allLabels = useSelector((state) => state.labels.items);

  const [isExpanded, setIsExpanded] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [color, setColor] = useState('#FFFFFF');
  const [isPinned, setIsPinned] = useState(false);
  const [isArchived, setIsArchived] = useState(false);
  const [reminder, setReminder] = useState(null);
  const [labels, setLabels] = useState([]);
  const [collaborators, setCollaborators] = useState([]);

  // Toolbar popovers
  const [showColorPalette, setShowColorPalette] = useState(false);
  const [showReminderPicker, setShowReminderPicker] = useState(false);
  const [showLabelMenu, setShowLabelMenu] = useState(false);

  // Sub-Topic: Refs
  const containerRef = useRef(null);
  const titleInputRef = useRef(null);
  const descInputRef = useRef(null);

  // Restore draft from Session Storage on mount (Main Topic: Session Storage API)
  useEffect(() => {
    const savedDraft = storageService.getDraftNote();
    if (savedDraft && (savedDraft.title || savedDraft.description)) {
      setTitle(savedDraft.title || '');
      setDescription(savedDraft.description || '');
      setColor(savedDraft.color || '#FFFFFF');
      setIsPinned(!!savedDraft.isPinned);
      setLabels(savedDraft.labels || []);
      setReminder(savedDraft.reminder || null);
      setIsExpanded(true);
    }
  }, []);

  // Autosave draft to Session Storage whenever inputs change
  useEffect(() => {
    if (title || description) {
      storageService.saveDraftNote({
        title,
        description,
        color,
        isPinned,
        labels,
        reminder
      });
    }
  }, [title, description, color, isPinned, labels, reminder]);

  const resetForm = () => {
    setTitle('');
    setDescription('');
    setColor('#FFFFFF');
    setIsPinned(false);
    setIsArchived(false);
    setReminder(null);
    setLabels([]);
    setCollaborators([]);
    setShowColorPalette(false);
    setShowReminderPicker(false);
    setShowLabelMenu(false);
    setIsExpanded(false);
    storageService.clearDraftNote();
  };

  const handleSaveNote = () => {
    if (title.trim() || description.trim()) {
      dispatch(
        addNote({
          title: title.trim(),
          description: description.trim(),
          color,
          isPinned,
          isArchived,
          reminder,
          labels,
          collaborators
        })
      );
    }
    resetForm();
  };

  // Sub-Topic: Refs - Click outside auto-saves and collapses
  useClickOutside(containerRef, () => {
    if (isExpanded) {
      handleSaveNote();
    }
  }, isExpanded);

  const handleExpand = () => {
    setIsExpanded(true);
    setTimeout(() => descInputRef.current?.focus(), 50);
  };

  const handleToggleLabel = (labelName) => {
    setLabels((prev) =>
      prev.includes(labelName) ? prev.filter((l) => l !== labelName) : [...prev, labelName]
    );
  };

  // Profiler callback for TakeNote
  const handleProfilerRender = (id, phase, actualDuration, baseDuration, startTime, commitTime) => {
    dispatch(
      updateProfilerMetrics({
        id,
        phase,
        actualDuration,
        baseDuration,
        commitTime
      })
    );
  };

  return (
    <React.Profiler id="TakeNoteProfiler" onRender={handleProfilerRender}>
      <div className="take-note-container" ref={containerRef}>
        {!isExpanded ? (
          /* Collapsed View */
          <div className="take-note-collapsed" onClick={handleExpand}>
            <span className="placeholder-text">Take a note...</span>
            <div className="collapsed-tools">
              <button
                type="button"
                className="collapsed-icon-btn"
                title="New list"
                onClick={(e) => {
                  e.stopPropagation();
                  handleExpand();
                }}
              >
                <CheckSquare size={18} />
              </button>
              <button
                type="button"
                className="collapsed-icon-btn"
                title="New note with drawing"
                onClick={(e) => {
                  e.stopPropagation();
                  handleExpand();
                }}
              >
                <Image size={18} />
              </button>
            </div>
          </div>
        ) : (
          /* Expanded View */
          <div className="take-note-expanded" style={{ backgroundColor: color }}>
            {/* Title & Pin Bar */}
            <div className="take-note-title-row">
              <input
                ref={titleInputRef}
                type="text"
                className="note-input title-input"
                placeholder="Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
              <button
                type="button"
                className={`note-tool-btn pin-btn ${isPinned ? 'pinned' : ''}`}
                onClick={() => setIsPinned(!isPinned)}
                title={isPinned ? 'Unpin note' : 'Pin note'}
              >
                <Pin size={18} fill={isPinned ? 'currentColor' : 'none'} />
              </button>
            </div>

            {/* Note Description Textarea */}
            <textarea
              ref={descInputRef}
              className="note-input desc-input"
              placeholder="Take a note..."
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />

            {/* Active Chips (Reminder, Labels) */}
            <div className="take-note-chips-row">
              {reminder && (
                <span className="chip-badge reminder-badge">
                  <Bell size={11} /> {reminder}
                  <button
                    type="button"
                    className="chip-remove"
                    onClick={() => setReminder(null)}
                  >
                    <X size={10} />
                  </button>
                </span>
              )}

              {labels.map((lbl) => (
                <span key={lbl} className="chip-badge label-badge">
                  <Tag size={11} /> {lbl}
                  <button
                    type="button"
                    className="chip-remove"
                    onClick={() => handleToggleLabel(lbl)}
                  >
                    <X size={10} />
                  </button>
                </span>
              ))}
            </div>

            {/* Bottom Toolbar & Close Button */}
            <div className="take-note-footer">
              <div className="take-note-actions">
                {/* 1. Reminder Picker */}
                <div className="action-popover-wrapper">
                  <button
                    type="button"
                    className="note-tool-btn"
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
                      onSelect={(rem) => {
                        setReminder(rem);
                        setShowReminderPicker(false);
                      }}
                      onClose={() => setShowReminderPicker(false)}
                    />
                  )}
                </div>

                {/* 2. Color Palette */}
                <div className="action-popover-wrapper">
                  <button
                    type="button"
                    className="note-tool-btn"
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
                      onSelect={(hex) => {
                        setColor(hex);
                        setShowColorPalette(false);
                      }}
                      onClose={() => setShowColorPalette(false)}
                    />
                  )}
                </div>

                {/* 3. Archive Note */}
                <button
                  type="button"
                  className={`note-tool-btn ${isArchived ? 'active-archive' : ''}`}
                  title={isArchived ? 'Unarchive' : 'Archive'}
                  onClick={() => setIsArchived(!isArchived)}
                >
                  <Archive size={16} />
                </button>

                {/* 4. Labels dropdown */}
                <div className="action-popover-wrapper">
                  <button
                    type="button"
                    className="note-tool-btn"
                    title="Add label"
                    onClick={() => {
                      setShowLabelMenu(!showLabelMenu);
                      setShowColorPalette(false);
                      setShowReminderPicker(false);
                    }}
                  >
                    <Tag size={16} />
                  </button>
                  {showLabelMenu && (
                    <div className="take-note-label-menu">
                      <div className="label-menu-title">Label note</div>
                      {allLabels.map((lbl) => (
                        <label key={lbl.id} className="label-item-choice">
                          <input
                            type="checkbox"
                            checked={labels.includes(lbl.name)}
                            onChange={() => handleToggleLabel(lbl.name)}
                          />
                          <span>{lbl.name}</span>
                        </label>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Close / Save Button */}
              <button
                type="button"
                className="take-note-close-btn"
                onClick={handleSaveNote}
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </React.Profiler>
  );
};

export default TakeNote;
