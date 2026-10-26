# FundooNotes UI - Collaborative Note Taking Application

A feature-rich Google Keep clone built with **ReactJS** and **JavaScript** (`.js`, `.jsx`). Features collaborative note sharing, labels, header live search, Redux state management, custom Render Props, React Portals, React Profiler, isolated iFrames with bidirectional `postMessage`, Storage APIs (Cookies & Session Storage), comprehensive Unit Testing with **Jest & Enzyme**, and deployment configuration for **Vercel**.

---

## 📑 Table of Contents
1. [Core Features & UI Requirements](#core-features--ui-requirements)
2. [Main Topics Implementation](#main-topics-implementation)
   - [1. State Management using Redux](#1-state-management-using-redux)
   - [2. Fragments](#2-fragments)
   - [3. Render Props Pattern](#3-render-props-pattern)
   - [4. React Router](#4-react-router)
   - [5. Storage API (Cookies, Session Storage, Local Storage)](#5-storage-api-cookies-session-storage-local-storage)
3. [Sub-Topics Implementation](#sub-topics-implementation)
   - [1. React Refs](#1-react-refs)
   - [2. React Portals](#2-react-portals)
   - [3. React Profiler](#3-react-profiler)
   - [4. iFrames with postMessage](#4-iframes-with-postmessage)
4. [Project Structure](#project-structure)
5. [Unit Testing with Jest & Enzyme](#unit-testing-with-jest--enzyme)
6. [Cloud Deployment to Vercel](#cloud-deployment-to-vercel)

---

## 🌟 Core Features & UI Requirements

- **Collaborate Notes with Users**:
  - Click the collaborator icon on any card or the expandable note creation box.
  - Opens a dedicated modal rendered via **React Portal** (`#portal-root`).
  - Displays the note owner with an "Owner" badge.
  - Lists current collaborators with avatars and emails.
  - Allows adding new collaborators by email with live validation and quick-invite chips from the mock directory.
  - Renders collaborator avatars on note cards with hover tooltips.
- **Header Search Bar**:
  - Live, instant search across note titles, descriptions, labels, and collaborator emails.
  - Global keyboard shortcut: Press `/` anywhere in the app to instantly focus the search input via **React Refs**.
  - Includes a clear (`X`) button to reset search queries.
- **Labels Management**:
  - Create, rename, and delete labels in Google Keep style via a Portal modal.
  - Assign multiple labels to any note via the label tag icon.
  - Sidebar dynamically lists all labels for one-click filtering (`/label/:labelName`).
- **Google Keep Card Actions**:
  - Pin / Unpin notes with separate "PINNED" and "OTHERS" sections.
  - Color palette with 12 Google Keep pastel background colors.
  - Reminders picker (scheduled alarms).
  - Archive and Unarchive.
  - Trash bin with restore and permanent deletion.
  - Grid View and List View switcher.

---

## 🧠 Main Topics Implementation

### 1. State Management using Redux
Located in [`src/store/`](file:///c:/Users/HP/Desktop/tweftWeek/src/store):
- **`notesSlice.js`**: Manages the note collection (CRUD, pin, archive, trash, color palette, collaborator assignments, and label associations). Automatically synchronizes with client storage.
- **`labelsSlice.js`**: Manages custom user labels (create, rename, delete) and modal visibility.
- **`authSlice.js`**: Tracks authentication state, active user profile, and session token. Coordinates with Cookies and Session Storage.
- **`uiSlice.js`**: Controls live search query, sidebar expanded/collapsed state, view mode (`grid` vs `list`), and React Profiler HUD performance metrics.
- **`index.js`**: Configures the central Redux store combining all slices.

### 2. Fragments
- **`React.Fragment`** is explicitly used with the `key` prop when rendering collections of elements without adding unnecessary DOM wrapper elements:
  - In [`src/components/Notes/NoteList.jsx`](file:///c:/Users/HP/Desktop/tweftWeek/src/components/Notes/NoteList.jsx) to group "PINNED" and "OTHERS" sections without polluting CSS Grid layouts.
  - In [`src/components/Notes/NoteCard.jsx`](file:///c:/Users/HP/Desktop/tweftWeek/src/components/Notes/NoteCard.jsx) to render collaborator avatars and label chips using `<React.Fragment key={...}>`.
  - In [`src/components/Common/ColorPalette.jsx`](file:///c:/Users/HP/Desktop/tweftWeek/src/components/Common/ColorPalette.jsx) for color swatches.
  - Short-syntax fragments (`<> ... </>`) used in conditional modal content and sidebar items.

### 3. Render Props Pattern
Implemented in [`src/components/RenderProps/FilteredNotesRenderer.jsx`](file:///c:/Users/HP/Desktop/tweftWeek/src/components/RenderProps/FilteredNotesRenderer.jsx):
- Encapsulates complex filtering algorithms (category routing, label matching, header live search query matching, and pinned vs other separation).
- Instead of tightly coupling UI representation, it passes processed data to a function prop (`children` or `render`):
  ```jsx
  <FilteredNotesRenderer
    notes={allNotes}
    searchQuery={searchQuery}
    filterType={filterType}
    labelFilter={labelName}
  >
    {({ pinnedNotes, otherNotes, totalCount, hasMatches }) => (
      // Consuming component controls the exact JSX layout
      <div className="notes-container">...</div>
    )}
  </FilteredNotesRenderer>
  ```
- Tested with Enzyme in [`src/__tests__/RenderProps.test.jsx`](file:///c:/Users/HP/Desktop/tweftWeek/src/__tests__/RenderProps.test.jsx).

### 4. React Router
Configured in [`src/App.jsx`](file:///c:/Users/HP/Desktop/tweftWeek/src/App.jsx):
- Declarative client-side routing with `react-router-dom`:
  - `/login`: User login page.
  - `/register`: Account registration.
  - `/notes`: Main collaborative workspace.
  - `/reminders`: Notes filtered with scheduled reminders.
  - `/archive`: Archived notes vault.
  - `/trash`: Trash bin with restore and permanent purge actions.
  - `/label/:labelName`: Dynamic parameter route for custom labels.
  - `/iframe-demo`: Interactive sandbox for `postMessage` protocol showcase.
- **`ProtectedRoute.jsx`**: Route guard verifying auth token from Redux and Cookies before rendering protected routes.

### 5. Storage API (Cookies, Session Storage, Local Storage)
Centralized in [`src/services/storageService.js`](file:///c:/Users/HP/Desktop/tweftWeek/src/services/storageService.js):
- **Cookies API (`js-cookie`)**:
  - `fundoo_auth_token`: Authentication token with configurable expiration (1 day or 30 days for "Remember Me").
  - `fundoo_user_email`: Remembered email for quick login.
- **Session Storage API (`window.sessionStorage`)**:
  - `fundoo_session_user`: Active session profile.
  - `fundoo_draft_note`: **Real-time autosave** of notes typed in the "Take a Note" expandable card. If the user accidentally refreshes or navigates away, the draft is restored!
  - `fundoo_view_mode`: User's session preference for grid vs list view.
- **Local Storage API (`window.localStorage`)**:
  - Fallback persistent storage for user accounts, notes, and labels across sessions.
- **Storage Diagnostics Modal**:
  - Click the **"Storage"** badge in the header to open a live inspector showing all active Cookies, Session Storage items, and Local Storage sizes in real-time.

---

## 🔍 Sub-Topics Implementation

### 1. React Refs
- **`useRef` for Auto-Focus**: Automatically sets focus on the collaborator email input when `CollaboratorModal` opens and on the note description textarea when `TakeNote` expands.
- **`useRef` for Keyboard Shortcut**: The header search bar listens for the `/` shortcut to focus the search input.
- **`useClickOutside` Custom Hook**: Uses DOM element refs to detect outside clicks and automatically save and collapse forms or close dropdown menus.
- **`useRef` for iFrame Window Reference**: Accesses `iframeRef.current.contentWindow` to execute `postMessage`.

### 2. React Portals
Implemented via [`src/components/Modals/Portal.jsx`](file:///c:/Users/HP/Desktop/tweftWeek/src/components/Modals/Portal.jsx) using `ReactDOM.createPortal`:
- In [`index.html`](file:///c:/Users/HP/Desktop/tweftWeek/index.html), a dedicated `<div id="portal-root"></div>` sits adjacent to `<div id="root"></div>`.
- All modals mount into `#portal-root`:
  1. **`CollaboratorModal.jsx`**: Dialog for managing note collaborators.
  2. **`EditNoteModal.jsx`**: Expanded full-card Google Keep note editor.
  3. **`EditLabelsModal.jsx`**: Label manager dialog.
  4. **`StorageDiagnosticsModal.jsx`**: Storage API live inspector.

### 3. React Profiler
- Wrapped around key components using `<React.Profiler id="..." onRender={handleProfilerRender}>`:
  - `TakeNoteProfiler`: Measures note editor creation mount and update phases.
  - `NotesListProfiler`: Measures note grid rendering and list updates.
- **Profiler Live HUD (`ProfilerHUD.jsx`)**:
  - Toggle via the **"Profiler"** badge in the header.
  - Renders a floating HUD overlay at the bottom-right showing:
    - Target ID
    - Phase (`mount` | `update`)
    - Actual render duration in ms
    - Base render duration in ms
    - Cumulative render counter
    - Performance rating: Optimal (<8ms), Moderate (8-16ms), Slow (>16ms).

### 4. iFrames with postMessage
Implemented in [`src/components/IframeEmbed/NoteIframeWidget.jsx`](file:///c:/Users/HP/Desktop/tweftWeek/src/components/IframeEmbed/NoteIframeWidget.jsx) and [`public/preview-frame.html`](file:///c:/Users/HP/Desktop/tweftWeek/public/preview-frame.html):
- Embeds an isolated `<iframe>` running in a sandbox environment.
- **Parent to iFrame**:
  - `iframeRef.current.contentWindow.postMessage({ type: 'SYNC_NOTE', payload: note }, '*')`
  - Sends note data and updates in real-time.
- **iFrame to Parent**:
  - `window.parent.postMessage({ type: 'NOTE_EDITED_BY_IFRAME', noteId, newTitle }, '*')`
  - Edits made inside the iframe are communicated back to the parent app and automatically dispatch updates to the Redux store!
- Includes a live **Event Traffic Log** displaying sent and received messages with timestamps.

---

## 📁 Project Structure

```
fundoo-notes-ui/
├── index.html                       # HTML root with #root and #portal-root
├── vite.config.js                   # Vite configuration
├── vercel.json                      # Vercel SPA deployment configuration
├── babel.config.cjs                 # Babel configuration for Jest
├── jest.config.cjs                  # Jest & Enzyme test configuration
├── package.json                     # Scripts & dependencies
├── public/
│   └── preview-frame.html           # Sandbox HTML for iFrame postMessage demo
├── src/
│   ├── index.jsx                    # Root entry point with Redux Provider
│   ├── App.jsx                      # React Router routes and ProtectedRoute
│   ├── App.css                      # Global styles & typography
│   ├── setupTests.js                # Enzyme React 18 Adapter configuration
│   ├── testUtils.jsx                # Redux test store and Provider wrapper
│   ├── components/
│   │   ├── Header/
│   │   │   ├── Header.jsx           # Header with search, view toggle, and profiler
│   │   │   ├── SearchBar.jsx        # Live search bar with Ref shortcut
│   │   │   └── Header.css
│   │   ├── Sidebar/
│   │   │   ├── Sidebar.jsx          # Collapsible navigation drawer
│   │   │   └── Sidebar.css
│   │   ├── Notes/
│   │   │   ├── TakeNote.jsx         # Expandable note form with Session autosave
│   │   │   ├── TakeNote.css
│   │   │   ├── NoteCard.jsx         # Card with collaborator avatars, labels, pins
│   │   │   ├── NoteCard.css
│   │   │   ├── NoteList.jsx         # Note grid utilizing Render Props & Profiler
│   │   │   └── NoteList.css
│   │   ├── Modals/
│   │   │   ├── Portal.jsx           # ReactDOM.createPortal wrapper
│   │   │   ├── CollaboratorModal.jsx# Collaborate notes with users dialog
│   │   │   ├── CollaboratorModal.css
│   │   │   ├── EditNoteModal.jsx    # Expanded note edit modal
│   │   │   ├── EditLabelsModal.jsx  # Labels manager modal
│   │   │   └── StorageDiagnosticsModal.jsx # Live Cookies & Session Storage inspector
│   │   ├── RenderProps/
│   │   │   └── FilteredNotesRenderer.jsx # Render Prop component for note filtering
│   │   ├── Profiler/
│   │   │   ├── ProfilerHUD.jsx      # Live React Profiler HUD overlay
│   │   │   └── ProfilerHUD.css
│   │   ├── IframeEmbed/
│   │   │   ├── NoteIframeWidget.jsx # iFrames with postMessage protocol
│   │   │   └── NoteIframeWidget.css
│   │   └── Common/
│   │       ├── ColorPalette.jsx     # Google Keep pastel color swatches
│   │       ├── ReminderPicker.jsx   # Reminder time scheduler
│   │       └── ProtectedRoute.jsx   # Cookie/Session auth verification
│   ├── pages/
│   │   ├── Login/                   # Login page with remember-me cookie
│   │   ├── Register/                # User registration
│   │   ├── Dashboard/               # Main dashboard
│   │   └── IframeDemo/              # iFrame postMessage showcase page
│   ├── store/
│   │   ├── index.js                 # Redux Toolkit store
│   │   ├── notesSlice.js            # Notes, collaborators, and labels slice
│   │   ├── labelsSlice.js           # Labels slice
│   │   ├── authSlice.js             # Auth slice
│   │   └── uiSlice.js               # UI, live search, and profiler metrics
│   ├── services/
│   │   ├── storageService.js        # Cookies, SessionStorage, LocalStorage API
│   │   └── mockData.js              # Preloaded sample notes & collaborator directory
│   ├── hooks/
│   │   └── useClickOutside.js       # Ref-based click outside listener
│   └── __tests__/
│       ├── Header.test.jsx          # Enzyme test for SearchBar and Redux search
│       ├── NoteCard.test.jsx        # Enzyme test for NoteCard, collaborators, labels
│       ├── CollaboratorModal.test.jsx# Enzyme test for Portal collaborator modal
│       ├── RenderProps.test.jsx     # Enzyme test for Render Props pattern
│       ├── notesSlice.test.js       # Redux slice unit tests
│       └── storageService.test.js   # Cookies and Session Storage API unit tests
```

---

## 🧪 Unit Testing with Jest & Enzyme

The project is configured with **Jest** and **Enzyme** (`@cfaester/enzyme-adapter-react-18`):
- Custom test environment configured in [`jest.config.cjs`](file:///c:/Users/HP/Desktop/tweftWeek/jest.config.cjs).
- Adapter initialized in [`src/setupTests.js`](file:///c:/Users/HP/Desktop/tweftWeek/src/setupTests.js).

### Running Unit Tests
```bash
# Run all Jest & Enzyme unit tests
npm test

# Run tests with code coverage report
npm run test:coverage
```

### Test Suite Summary:
- **`CollaboratorModal.test.jsx`**: Tests rendering into Portal, owner badge, collaborator email lists, and add/remove buttons.
- **`Header.test.jsx`**: Tests Enzyme shallow/mount rendering of `SearchBar`, live Redux dispatch on typing, and clear query action.
- **`NoteCard.test.jsx`**: Tests rendering of note titles, descriptions, collaborator avatars, labels, pin toggling, and collaborator modal triggers.
- **`RenderProps.test.jsx`**: Validates the `FilteredNotesRenderer` render prop callback with category filtering, search queries, and label matching.
- **`notesSlice.test.js`**: Tests Redux Toolkit slice reducers (`addNote`, `updateNote`, `pinNote`, `archiveNote`, `trashNote`, `addCollaborator`, `removeCollaborator`, `addLabelToNote`).
- **`storageService.test.js`**: Unit tests verifying `js-cookie` token persistence, 30-day remember-me, and `sessionStorage` autosaved draft notes.

---

## 🚀 Cloud Deployment to Vercel

The application is pre-configured and ready for deployment to **Vercel**.

### Configuration File: `vercel.json`
```json
{
  "version": 2,
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite",
  "routes": [
    {
      "src": "/assets/(.*)",
      "headers": { "cache-control": "max-age=31536000, immutable" },
      "dest": "/assets/$1"
    },
    {
      "handle": "filesystem"
    },
    {
      "src": "/.*",
      "dest": "/index.html"
    }
  ]
}
```

### Option A: Deploy via Vercel CLI
```bash
# 1. Install Vercel CLI globally (if not already installed)
npm install -g vercel

# 2. Log in to your Vercel account
vercel login

# 3. Deploy preview
vercel

# 4. Deploy to production
vercel --prod
```

### Option B: Deploy via GitHub / GitLab / Bitbucket
1. Initialize a git repository and commit the project:
   ```bash
   git init
   git add .
   git commit -m "feat: complete fundoonotes UI with Redux, Render Props, Portals, Profiler, and iFrames"
   git branch -M main
   git remote add origin https://github.com/<your-username>/fundoonotes-ui.git
   git push -u origin main
   ```
2. Log in to [vercel.com](https://vercel.com).
3. Click **"Add New Project"** and import your `fundoonotes-ui` repository.
4. Vercel automatically detects the Vite framework and applies the settings from `vercel.json`.
5. Click **"Deploy"**. Your FundooNotes app will be live with a free SSL certificate!

---

## 💻 Local Development Setup

```bash
# 1. Install dependencies
npm install --legacy-peer-deps

# 2. Start local development server
npm run dev
# The app opens at http://localhost:3000

# 3. Build for production
npm run build

# 4. Preview production build locally
npm run preview
```

### Demo Login Credentials:
- **Email:** `admin@fundoo.org`
- **Password:** `fundoo123`
- *(Or click the **"Fill Demo User"** link on the login page)*
