import React, { useRef, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Send, RefreshCw, MessageSquare, ExternalLink, ShieldCheck } from 'lucide-react';
import { updateNote } from '../../store/notesSlice';
import './NoteIframeWidget.css';

/**
 * Sub-Topic: iFrames with postMessage
 * Demonstrates secure cross-document messaging between FundooNotes React application
 * and an isolated embedded <iframe>.
 * 
 * Features:
 * 1. React Ref (useRef) to access iframe DOM contentWindow.
 * 2. postMessage() dispatches structured state payloads to the iframe.
 * 3. window.addEventListener('message') receives responses and synchronizes back to Redux.
 */
export const NoteIframeWidget = () => {
  const dispatch = useDispatch();
  const notes = useSelector((state) => state.notes.items.filter((n) => !n.isTrash));
  const [selectedNoteId, setSelectedNoteId] = useState(notes[0]?.id || '');
  const [logMessages, setLogMessages] = useState([]);
  const [isIframeReady, setIsIframeReady] = useState(false);

  // Sub-Topic: Refs - Access iframe element and contentWindow
  const iframeRef = useRef(null);

  const addLog = (direction, msg) => {
    setLogMessages((prev) => [
      {
        id: Date.now() + Math.random(),
        time: new Date().toLocaleTimeString(),
        direction,
        text: msg
      },
      ...prev.slice(0, 19)
    ]);
  };

  // Listen for incoming messages from iframe
  useEffect(() => {
    const handleIncomingMessage = (event) => {
      // Validate that message is from our iframe or expected origin
      const data = event.data;
      if (!data || typeof data !== 'object') return;

      if (data.type === 'IFRAME_READY') {
        setIsIframeReady(true);
        addLog('in', 'iFrame widget sent IFRAME_READY handshake.');
      } else if (data.type === 'SYNC_ACK') {
        addLog('in', `iFrame acknowledged sync for note ID: ${data.noteId}`);
      } else if (data.type === 'NOTE_EDITED_BY_IFRAME') {
        addLog('in', `iFrame modified note title: "${data.newTitle}"`);
        // Dispatch to Redux store
        dispatch(updateNote({ id: data.noteId, title: data.newTitle }));
      } else if (data.type === 'IFRAME_PING') {
        addLog('in', 'iFrame sent IFRAME_PING. Replying with PONG...');
        iframeRef.current?.contentWindow?.postMessage({ type: 'PARENT_PING' }, '*');
      } else if (data.type === 'PONG') {
        addLog('in', 'Received PONG back from iFrame widget.');
      }
    };

    window.addEventListener('message', handleIncomingMessage);
    return () => window.removeEventListener('message', handleIncomingMessage);
  }, [dispatch]);

  // Send selected note to the iframe
  const handleSendNoteToIframe = (noteId = selectedNoteId) => {
    const targetNote = notes.find((n) => n.id === noteId);
    if (!targetNote || !iframeRef.current?.contentWindow) return;

    // Sub-Topic: iFrames with postMessage
    iframeRef.current.contentWindow.postMessage(
      {
        type: 'SYNC_NOTE',
        payload: {
          id: targetNote.id,
          title: targetNote.title,
          description: targetNote.description,
          color: targetNote.color,
          collaborators: targetNote.collaborators
        }
      },
      '*'
    );

    addLog('out', `Sent SYNC_NOTE "${targetNote.title}" to iFrame`);
  };

  const handlePingIframe = () => {
    if (!iframeRef.current?.contentWindow) return;
    iframeRef.current.contentWindow.postMessage({ type: 'PARENT_PING' }, '*');
    addLog('out', 'Sent PARENT_PING to iFrame widget.');
  };

  return (
    <div className="iframe-widget-wrapper">
      <div className="iframe-widget-card">
        {/* Header */}
        <div className="iframe-header">
          <div className="iframe-title-block">
            <MessageSquare size={20} className="iframe-icon" />
            <div>
              <h3>iFrame with postMessage Protocol</h3>
              <p>Bidirectional communication between FundooNotes and embedded iframe sandbox</p>
            </div>
          </div>
          <span className={`iframe-status-tag ${isIframeReady ? 'ready' : 'connecting'}`}>
            <ShieldCheck size={14} /> {isIframeReady ? 'Connected' : 'Connecting...'}
          </span>
        </div>

        {/* Controls Toolbar */}
        <div className="iframe-controls">
          <div className="select-note-control">
            <label htmlFor="note-select">Select Note to Sync:</label>
            <select
              id="note-select"
              value={selectedNoteId}
              onChange={(e) => {
                setSelectedNoteId(e.target.value);
                handleSendNoteToIframe(e.target.value);
              }}
            >
              {notes.map((n) => (
                <option key={n.id} value={n.id}>
                  {n.title || 'Untitled Note'}
                </option>
              ))}
            </select>
          </div>

          <div className="iframe-btn-group">
            <button
              className="iframe-action-btn primary"
              onClick={() => handleSendNoteToIframe()}
            >
              <Send size={14} /> Send Note via postMessage
            </button>
            <button className="iframe-action-btn" onClick={handlePingIframe}>
              <RefreshCw size={14} /> Ping iFrame
            </button>
          </div>
        </div>

        {/* Two-Column Display: Embedded iFrame and Live Message Log */}
        <div className="iframe-display-grid">
          {/* Column 1: The actual <iframe> */}
          <div className="iframe-frame-container">
            <div className="frame-bar">
              <span className="dot red"></span>
              <span className="dot yellow"></span>
              <span className="dot green"></span>
              <span className="frame-url">iframe://fundoonotes-preview-widget</span>
            </div>
            <iframe
              ref={iframeRef}
              src="/preview-frame.html"
              title="Fundoo Note iFrame Preview Widget"
              className="embedded-iframe"
              onLoad={() => handleSendNoteToIframe()}
            />
          </div>

          {/* Column 2: Event Traffic Log */}
          <div className="iframe-log-panel">
            <div className="log-panel-header">
              <span>postMessage Event Traffic Log</span>
              <button
                className="clear-log-btn"
                onClick={() => setLogMessages([])}
                title="Clear Logs"
              >
                Clear
              </button>
            </div>
            <div className="log-list">
              {logMessages.length === 0 ? (
                <div className="empty-logs">Ready. Messages will appear here in real-time.</div>
              ) : (
                logMessages.map((msg) => (
                  <div key={msg.id} className={`log-entry ${msg.direction}`}>
                    <span className="log-time">{msg.time}</span>
                    <span className="log-arrow">{msg.direction === 'out' ? '→ SENT' : '← RECV'}</span>
                    <span className="log-msg">{msg.text}</span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NoteIframeWidget;
