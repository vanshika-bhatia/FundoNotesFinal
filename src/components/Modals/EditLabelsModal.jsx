import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Tag, Plus, Check, Trash2, Edit2, X } from 'lucide-react';
import Portal from './Portal';
import { addLabel, editLabel, deleteLabel, setEditLabelsModalOpen } from '../../store/labelsSlice';
import './EditLabelsModal.css';

/**
 * Requirement: Labels management modal
 * Sub-Topic: Portal (renders via ReactDOM.createPortal)
 */
export const EditLabelsModal = () => {
  const dispatch = useDispatch();
  const isOpen = useSelector((state) => state.labels.isEditLabelsModalOpen);
  const labels = useSelector((state) => state.labels.items);

  const [newLabelInput, setNewLabelInput] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState('');

  if (!isOpen) return null;

  const handleClose = () => {
    setNewLabelInput('');
    setEditingId(null);
    dispatch(setEditLabelsModalOpen(false));
  };

  const handleCreate = () => {
    if (newLabelInput.trim()) {
      dispatch(addLabel(newLabelInput.trim()));
      setNewLabelInput('');
    }
  };

  const handleStartEdit = (label) => {
    setEditingId(label.id);
    setEditingText(label.name);
  };

  const handleSaveEdit = (id) => {
    if (editingText.trim()) {
      dispatch(editLabel({ id, newName: editingText.trim() }));
    }
    setEditingId(null);
  };

  const handleDelete = (id) => {
    dispatch(deleteLabel(id));
  };

  return (
    <Portal>
      <div className="labels-modal-overlay" onClick={handleClose}>
        <div
          className="labels-modal-card"
          onClick={(e) => e.stopPropagation()}
          role="dialog"
          aria-modal="true"
        >
          <div className="labels-modal-header">
            <h4>Edit labels</h4>
          </div>

          <div className="labels-modal-body">
            {/* Create new label input */}
            <div className="create-label-row">
              <button
                type="button"
                className="label-action-btn"
                onClick={() => setNewLabelInput('')}
                title="Cancel"
              >
                {newLabelInput ? <X size={18} /> : <Plus size={18} />}
              </button>
              <input
                type="text"
                className="create-label-input"
                placeholder="Create new label"
                value={newLabelInput}
                onChange={(e) => setNewLabelInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleCreate();
                }}
              />
              <button
                type="button"
                className="label-action-btn primary-btn"
                onClick={handleCreate}
                disabled={!newLabelInput.trim()}
                title="Create label"
              >
                <Check size={18} />
              </button>
            </div>

            {/* Existing Labels List with React.Fragment explicitly used */}
            <div className="labels-scroll-list">
              {labels.map((lbl) => (
                <React.Fragment key={lbl.id}>
                  <div className="label-item-row">
                    {editingId === lbl.id ? (
                      <>
                        <button
                          type="button"
                          className="label-action-btn danger-btn"
                          onClick={() => handleDelete(lbl.id)}
                          title="Delete label"
                        >
                          <Trash2 size={16} />
                        </button>
                        <input
                          type="text"
                          className="edit-label-input"
                          value={editingText}
                          onChange={(e) => setEditingText(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') handleSaveEdit(lbl.id);
                          }}
                          autoFocus
                        />
                        <button
                          type="button"
                          className="label-action-btn primary-btn"
                          onClick={() => handleSaveEdit(lbl.id)}
                          title="Save label"
                        >
                          <Check size={16} />
                        </button>
                      </>
                    ) : (
                      <>
                        <div className="label-icon-wrapper">
                          <Tag size={16} />
                        </div>
                        <span
                          className="label-name-text"
                          onDoubleClick={() => handleStartEdit(lbl)}
                        >
                          {lbl.name}
                        </span>
                        <div className="label-actions-end">
                          <button
                            type="button"
                            className="label-action-btn"
                            onClick={() => handleStartEdit(lbl)}
                            title="Rename label"
                          >
                            <Edit2 size={14} />
                          </button>
                          <button
                            type="button"
                            className="label-action-btn danger-hover"
                            onClick={() => handleDelete(lbl.id)}
                            title="Delete label"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                </React.Fragment>
              ))}
            </div>
          </div>

          <div className="labels-modal-footer">
            <button className="labels-done-btn" onClick={handleClose}>
              Done
            </button>
          </div>
        </div>
      </div>
    </Portal>
  );
};

export default EditLabelsModal;
