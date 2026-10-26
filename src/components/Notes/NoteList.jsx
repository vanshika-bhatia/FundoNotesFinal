import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Trash2, SearchX, LightbulbOff } from 'lucide-react';
import FilteredNotesRenderer from '../RenderProps/FilteredNotesRenderer';
import NoteCard from './NoteCard';
import { emptyTrash } from '../../store/notesSlice';
import { updateProfilerMetrics } from '../../store/uiSlice';
import './NoteList.css';

/**
 * NoteList Component
 * Main Topic: State management using Redux
 * Main Topic: Render Props pattern (FilteredNotesRenderer)
 * Main Topic: Fragments (React.Fragment grouping pinned and other notes)
 * Sub-Topic: Profiler (<React.Profiler id="NotesListProfiler">)
 */
export const NoteList = ({ filterType = 'notes', labelName = null }) => {
  const dispatch = useDispatch();
  const allNotes = useSelector((state) => state.notes.items);
  const searchQuery = useSelector((state) => state.ui.searchQuery);
  const viewMode = useSelector((state) => state.ui.viewMode);

  // Profiler onRender callback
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

  const handleEmptyTrash = () => {
    if (window.confirm('Empty trash? All items will be permanently deleted.')) {
      dispatch(emptyTrash());
    }
  };

  return (
    <React.Profiler id="NotesListProfiler" onRender={handleProfilerRender}>
      <div className="note-list-wrapper">
        {/* Trash tab header notice */}
        {filterType === 'trash' && (
          <div className="trash-banner">
            <span>Notes in Trash are deleted after 7 days.</span>
            <button className="empty-trash-btn" onClick={handleEmptyTrash}>
              <Trash2 size={15} /> Empty Trash
            </button>
          </div>
        )}

        {/* Main Topic: Render Props Pattern */}
        <FilteredNotesRenderer
          notes={allNotes}
          searchQuery={searchQuery}
          filterType={filterType}
          labelFilter={labelName}
        >
          {({ pinnedNotes, otherNotes, totalCount, hasMatches }) => {
            // Case 1: Search yielded 0 results
            if (!hasMatches && searchQuery) {
              return (
                <div className="empty-state-card">
                  <SearchX size={48} className="empty-icon" />
                  <h3>No matching notes found</h3>
                  <p>Check your search for "{searchQuery}" or try different keywords.</p>
                </div>
              );
            }

            // Case 2: Category is completely empty
            if (totalCount === 0) {
              let emptyMsg = 'Notes you add appear here';
              if (filterType === 'archive') emptyMsg = 'Your archived notes appear here';
              if (filterType === 'trash') emptyMsg = 'No notes in Trash';
              if (filterType === 'reminders') emptyMsg = 'Notes with upcoming reminders appear here';
              if (filterType === 'label') emptyMsg = `No notes with label "${labelName}" yet`;

              return (
                <div className="empty-state-card">
                  <LightbulbOff size={48} className="empty-icon" />
                  <p className="empty-lead-text">{emptyMsg}</p>
                </div>
              );
            }

            // Case 3: Display Notes (Separated into Pinned and Other using React.Fragment)
            const hasPinned = pinnedNotes.length > 0 && filterType === 'notes';

            return (
              <div className="notes-container">
                {/* PINNED SECTION with explicit React.Fragment */}
                {hasPinned && (
                  <React.Fragment key="pinned-notes-group">
                    <div className="notes-section-header">PINNED</div>
                    <div className={`notes-grid ${viewMode === 'list' ? 'list-view' : 'grid-view'}`}>
                      {pinnedNotes.map((note) => (
                        <NoteCard key={note.id} note={note} viewMode={viewMode} />
                      ))}
                    </div>
                  </React.Fragment>
                )}

                {/* OTHER SECTION with explicit React.Fragment */}
                {otherNotes.length > 0 && (
                  <React.Fragment key="other-notes-group">
                    {hasPinned && <div className="notes-section-header">OTHERS</div>}
                    <div className={`notes-grid ${viewMode === 'list' ? 'list-view' : 'grid-view'}`}>
                      {otherNotes.map((note) => (
                        <NoteCard key={note.id} note={note} viewMode={viewMode} />
                      ))}
                    </div>
                  </React.Fragment>
                )}
              </div>
            );
          }}
        </FilteredNotesRenderer>
      </div>
    </React.Profiler>
  );
};

export default NoteList;
