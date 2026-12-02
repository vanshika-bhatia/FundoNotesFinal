# FundooNotes – Note Taking Application

FundooNotes is a React-based note management application inspired by Google Keep. It allows users to create, edit, organize, search, archive, and manage notes with features like labels, reminders, pinning, and collaborator management.

## Features

- **Authentication:** Login, registration, protected routes, and Remember Me.
- **Notes Management:** Create, edit, delete, pin, archive, restore, and change note colors.
- **Collaborators:** Add and remove collaborators using email addresses.
- **Labels:** Create, rename, delete, and assign labels to notes.
- **Search:** Search notes by title, description, labels, and collaborator details.
- **Reminders:** Set and manage reminders for notes.
- **Trash:** Restore deleted notes or permanently delete them.
- **Grid/List View:** Switch between different note layouts.
- **iFrame Communication:** Bidirectional communication using the postMessage API.
- **Storage Diagnostics:** Inspect Cookies, Local Storage, and Session Storage.
- **React Profiler:** Monitor component rendering performance.

## Tech Stack

- React.js 18
- JavaScript (ES6+)
- Redux Toolkit
- React Redux
- React Router DOM
- HTML5 & CSS3
- Lucide React
- Vite
- Jest & Enzyme
- js-cookie

## React Concepts Implemented

- Redux Toolkit for centralized state management.
- React Hooks for state and lifecycle management.
- React Router for client-side navigation and protected routes.
- Render Props pattern for reusable note filtering.
- React Portals for modal rendering.
- React Fragments for grouping elements.
- useRef for DOM access and focus management.
- React Profiler for performance monitoring.
- Browser Storage APIs: Cookies, Local Storage, and Session Storage.
- iFrame communication using window.postMessage().

## Project Structure

```text
src/
├── components/
│   ├── Common/
│   ├── Header/
│   ├── Sidebar/
│   ├── Notes/
│   ├── Modals/
│   ├── RenderProps/
│   ├── Profiler/
│   └── IframeEmbed/
│
├── pages/
│   ├── Dashboard/
│   ├── Login/
│   ├── Register/
│   └── IframeDemo/
│
├── services/
│   ├── mockData.js
│   └── storageService.js
│
├── store/
│   ├── authSlice.js
│   ├── notesSlice.js
│   ├── labelsSlice.js
│   ├── uiSlice.js
│   └── index.js
│
├── hooks/
├── __tests__/
├── App.jsx
├── App.css
└── index.jsx
```

## Installation and Setup

**1. Clone the repository**

```bash
git clone <repository-url>
```

**2. Navigate to the project**

```bash
cd tweftWeek
```

**3. Install dependencies**

```bash
npm install --legacy-peer-deps
```

**4. Start the development server**

```bash
npm run dev
```

**5. Open in browser**

```text
http://localhost:3000
```

## Testing

Run unit and component tests:

```bash
npm test
```

Generate test coverage:

```bash
npm run test:coverage
```

## Build

Create a production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Demo Credentials

- Email: `admin@fundoo.org`
- Password: `fundoo123`

## Project Objective

To develop a feature-rich note management application while demonstrating practical implementation of React, Redux Toolkit, routing, browser storage, reusable component patterns, performance monitoring, and cross-window communication.

---

**FundooNotes – Organize Your Thoughts, Manage Your Notes!**
