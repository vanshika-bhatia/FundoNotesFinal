import React from 'react';
import { useLocation, useParams } from 'react-router-dom';
import Header from '../../components/Header/Header';
import Sidebar from '../../components/Sidebar/Sidebar';
import TakeNote from '../../components/Notes/TakeNote';
import NoteList from '../../components/Notes/NoteList';
import CollaboratorModal from '../../components/Modals/CollaboratorModal';
import EditNoteModal from '../../components/Modals/EditNoteModal';
import EditLabelsModal from '../../components/Modals/EditLabelsModal';
import StorageDiagnosticsModal from '../../components/Modals/StorageDiagnosticsModal';
import ProfilerHUD from '../../components/Profiler/ProfilerHUD';
import './Dashboard.css';

/**
 * Dashboard Page
 * Main Topics:
 * - State management using Redux
 * - React Router (nested views for Notes, Reminders, Archive, Trash, Labels)
 * - Fragments
 * - Render Props
 * - Storage API (Cookies, Session Storage)
 * Sub-Topics:
 * - Refs
 * - Portal (CollaboratorModal, EditNoteModal, EditLabelsModal)
 * - Profiler (ProfilerHUD live overlay)
 */
export const Dashboard = () => {
  const location = useLocation();
  const { labelName } = useParams();

  // Determine active view/category based on URL path
  let filterType = 'notes';
  if (location.pathname.startsWith('/reminders')) {
    filterType = 'reminders';
  } else if (location.pathname.startsWith('/archive')) {
    filterType = 'archive';
  } else if (location.pathname.startsWith('/trash')) {
    filterType = 'trash';
  } else if (location.pathname.startsWith('/label/')) {
    filterType = 'label';
  }

  const showTakeNote = filterType === 'notes';

  return (
    <div className="fundoo-layout">
      {/* 1. Header (Sticky) */}
      <Header />

      <div className="fundoo-body">
        {/* 2. Collapsible Sidebar Drawer */}
        <Sidebar />

        {/* 3. Main Content Workspace */}
        <main className="fundoo-main-content">
          {showTakeNote && <TakeNote />}
          <NoteList filterType={filterType} labelName={labelName} />
        </main>
      </div>

      {/* 4. Portal-based Dialogs & Modals */}
      <CollaboratorModal />
      <EditNoteModal />
      <EditLabelsModal />
      <StorageDiagnosticsModal />

      {/* 5. Live React Profiler HUD */}
      <ProfilerHUD />
    </div>
  );
};

export default Dashboard;
