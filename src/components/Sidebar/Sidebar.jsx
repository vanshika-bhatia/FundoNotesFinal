import React from 'react';
import { NavLink } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import {
  Lightbulb,
  Bell,
  Tag,
  Edit2,
  Archive,
  Trash2,
  Tv,
  MessageSquare
} from 'lucide-react';
import { setEditLabelsModalOpen } from '../../store/labelsSlice';
import './Sidebar.css';

/**
 * Main Topic: React Router
 * Sidebar navigation drawer with responsive collapsing and label filtering
 */
export const Sidebar = () => {
  const dispatch = useDispatch();
  const isSidebarOpen = useSelector((state) => state.ui.isSidebarOpen);
  const labels = useSelector((state) => state.labels.items);

  const handleOpenEditLabels = (e) => {
    e.preventDefault();
    dispatch(setEditLabelsModalOpen(true));
  };

  return (
    <aside className={`fundoo-sidebar ${isSidebarOpen ? 'expanded' : 'collapsed'}`}>
      <nav className="sidebar-nav">
        {/* 1. Notes (Default) */}
        <NavLink
          to="/notes"
          className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          title="Notes"
        >
          <div className="nav-icon-container">
            <Lightbulb size={20} />
          </div>
          <span className="nav-text">Notes</span>
        </NavLink>

        {/* 2. Reminders */}
        <NavLink
          to="/reminders"
          className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          title="Reminders"
        >
          <div className="nav-icon-container">
            <Bell size={20} />
          </div>
          <span className="nav-text">Reminders</span>
        </NavLink>

        <div className="nav-divider" />

        {/* 3. Labels List with React.Fragment explicitly used */}
        <div className="labels-nav-group">
          {labels.map((lbl) => (
            <React.Fragment key={lbl.id}>
              <NavLink
                to={`/label/${encodeURIComponent(lbl.name)}`}
                className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                title={lbl.name}
              >
                <div className="nav-icon-container">
                  <Tag size={20} />
                </div>
                <span className="nav-text">{lbl.name}</span>
              </NavLink>
            </React.Fragment>
          ))}

          {/* Edit labels button */}
          <button
            type="button"
            className="nav-item edit-labels-btn"
            onClick={handleOpenEditLabels}
            title="Edit labels"
          >
            <div className="nav-icon-container">
              <Edit2 size={20} />
            </div>
            <span className="nav-text">Edit labels</span>
          </button>
        </div>

        <div className="nav-divider" />

        {/* 4. Archive */}
        <NavLink
          to="/archive"
          className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          title="Archive"
        >
          <div className="nav-icon-container">
            <Archive size={20} />
          </div>
          <span className="nav-text">Archive</span>
        </NavLink>

        {/* 5. Trash */}
        <NavLink
          to="/trash"
          className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          title="Trash"
        >
          <div className="nav-icon-container">
            <Trash2 size={20} />
          </div>
          <span className="nav-text">Trash</span>
        </NavLink>

        <div className="nav-divider" />

        {/* 6. iFrame postMessage Showcase Demo */}
        <NavLink
          to="/iframe-demo"
          className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          title="iFrame postMessage Demo"
        >
          <div className="nav-icon-container">
            <MessageSquare size={20} />
          </div>
          <span className="nav-text">iFrame postMessage</span>
        </NavLink>
      </nav>
    </aside>
  );
};

export default Sidebar;
