import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './components/Common/ProtectedRoute';
import Login from './pages/Login/Login';
import Register from './pages/Register/Register';
import Dashboard from './pages/Dashboard/Dashboard';
import IframeDemoPage from './pages/IframeDemo/IframeDemoPage';
import './App.css';

/**
 * Main Application Component
 * 
 * Main Topics covered:
 * 1. State management using Redux (Redux store Provider at root)
 * 2. Fragments (React.Fragment explicit keys in cards, lists, and palettes)
 * 3. Render Props (FilteredNotesRenderer for custom rendering of filtered notes)
 * 4. React Router (declarative client-side routing, protected routes, dynamic params)
 * 5. Storage API like Cookies, Session Storage (tokens in cookies, session draft autosave)
 * 
 * Sub-Topics covered:
 * 1. Refs (focus management, outside click handling, iframe contentWindow communication)
 * 2. Portal (CollaboratorModal, EditNoteModal, EditLabelsModal into #portal-root)
 * 3. Profiler (<React.Profiler> instrumentation with live HUD)
 * 4. iFrames with postMessage (bidirectional parent-iframe sync)
 */
export const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Authentication Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected FundooNotes Routes */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Navigate to="/notes" replace />
            </ProtectedRoute>
          }
        />
        <Route
          path="/notes"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/reminders"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/archive"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/trash"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/label/:labelName"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/iframe-demo"
          element={
            <ProtectedRoute>
              <IframeDemoPage />
            </ProtectedRoute>
          }
        />

        {/* Fallback route */}
        <Route path="*" element={<Navigate to="/notes" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
