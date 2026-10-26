import React from 'react';
import Header from '../../components/Header/Header';
import Sidebar from '../../components/Sidebar/Sidebar';
import NoteIframeWidget from '../../components/IframeEmbed/NoteIframeWidget';
import CollaboratorModal from '../../components/Modals/CollaboratorModal';
import EditNoteModal from '../../components/Modals/EditNoteModal';
import EditLabelsModal from '../../components/Modals/EditLabelsModal';
import StorageDiagnosticsModal from '../../components/Modals/StorageDiagnosticsModal';
import ProfilerHUD from '../../components/Profiler/ProfilerHUD';

/**
 * Sub-Topic: iFrames with postMessage Showcase Page
 */
export const IframeDemoPage = () => {
  return (
    <div className="fundoo-layout">
      <Header />
      <div className="fundoo-body">
        <Sidebar />
        <main className="fundoo-main-content">
          <NoteIframeWidget />
        </main>
      </div>

      <CollaboratorModal />
      <EditNoteModal />
      <EditLabelsModal />
      <StorageDiagnosticsModal />
      <ProfilerHUD />
    </div>
  );
};

export default IframeDemoPage;
