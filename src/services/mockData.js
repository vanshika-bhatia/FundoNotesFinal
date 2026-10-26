/**
 * Initial Mock Data for FundooNotes
 * Includes preloaded notes with colors, collaborators, labels, and reminders.
 */

export const INITIAL_COLLABORATORS_DIRECTORY = [
  { id: 'collab-1', name: 'Alice Walker', email: 'alice.walker@fundoo.org', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100' },
  { id: 'collab-2', name: 'Brian Miller', email: 'brian.miller@fundoo.org', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100' },
  { id: 'collab-3', name: 'Chloe Davis', email: 'chloe.davis@fundoo.org', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100' },
  { id: 'collab-4', name: 'David Wilson', email: 'david.wilson@fundoo.org', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100' },
  { id: 'collab-5', name: 'Elena Rostova', email: 'elena.rostova@fundoo.org', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100' }
];

export const INITIAL_LABELS = [
  { id: 'label-1', name: 'Work' },
  { id: 'label-2', name: 'Personal' },
  { id: 'label-3', name: 'React Architecture' },
  { id: 'label-4', name: 'Urgent' },
  { id: 'label-5', name: 'Fundoo' }
];

export const NOTE_COLORS = [
  { id: 'default', name: 'Default', hex: '#FFFFFF', border: '#e0e0e0' },
  { id: 'coral', name: 'Coral', hex: '#FA8072', border: '#f76a5b' },
  { id: 'peach', name: 'Peach', hex: '#FFF0DB', border: '#ffd8a8' },
  { id: 'sand', name: 'Sand', hex: '#FFF9D2', border: '#ffe885' },
  { id: 'mint', name: 'Mint', hex: '#E2F6D5', border: '#b9ebb0' },
  { id: 'sage', name: 'Sage', hex: '#E9EEF6', border: '#c3d3eb' },
  { id: 'fog', name: 'Fog', hex: '#F6E2DD', border: '#eec3ba' },
  { id: 'storm', name: 'Storm', hex: '#EFEFF1', border: '#d9d9df' },
  { id: 'dusk', name: 'Dusk', hex: '#F3E5F5', border: '#e1bee7' },
  { id: 'blossom', name: 'Blossom', hex: '#FCE4EC', border: '#f8bbd0' },
  { id: 'clay', name: 'Clay', hex: '#E0F2F1', border: '#b2dfdb' },
  { id: 'chalk', name: 'Chalk', hex: '#E1F5FE', border: '#b3e5fc' }
];

export const INITIAL_NOTES = [
  {
    id: 'note-101',
    title: '🚀 React & Redux Architecture Sprint',
    description: 'Implement Redux Toolkit state management, Render Props pattern for note filtering, Portals for modals, and React Router client routing.',
    color: '#FFF0DB',
    isPinned: true,
    isArchived: false,
    isTrash: false,
    reminder: 'Tomorrow, 10:00 AM',
    labels: ['React Architecture', 'Work'],
    collaborators: [
      { id: 'collab-1', name: 'Alice Walker', email: 'alice.walker@fundoo.org' },
      { id: 'collab-2', name: 'Brian Miller', email: 'brian.miller@fundoo.org' }
    ],
    updatedAt: new Date(Date.now() - 3600000).toISOString()
  },
  {
    id: 'note-102',
    title: '🤝 Collaborate Notes with Users',
    description: 'Collaborate notes seamlessly! Click the collaborator icon on any card to invite teammates by email via React Portals.',
    color: '#E2F6D5',
    isPinned: true,
    isArchived: false,
    isTrash: false,
    reminder: null,
    labels: ['Fundoo', 'Urgent'],
    collaborators: [
      { id: 'collab-3', name: 'Chloe Davis', email: 'chloe.davis@fundoo.org' }
    ],
    updatedAt: new Date(Date.now() - 7200000).toISOString()
  },
  {
    id: 'note-103',
    title: '📦 Storage API & Authentication',
    description: 'Auth tokens saved in Cookies with expiration policy; active draft notes autosaved in Session Storage; mock users and notes cached in Local Storage.',
    color: '#E1F5FE',
    isPinned: false,
    isArchived: false,
    isTrash: false,
    reminder: 'Friday, 4:00 PM',
    labels: ['Work'],
    collaborators: [],
    updatedAt: new Date(Date.now() - 14400000).toISOString()
  },
  {
    id: 'note-104',
    title: '⚡ React Profiler & Performance HUD',
    description: 'Real-time performance metrics tracking mount/update phases, actual render duration, and commit timestamps with <React.Profiler>.',
    color: '#F3E5F5',
    isPinned: false,
    isArchived: false,
    isTrash: false,
    reminder: null,
    labels: ['React Architecture'],
    collaborators: [
      { id: 'collab-4', name: 'David Wilson', email: 'david.wilson@fundoo.org' }
    ],
    updatedAt: new Date(Date.now() - 86400000).toISOString()
  },
  {
    id: 'note-105',
    title: '🖼️ iFrames with postMessage Protocol',
    description: 'Bidirectional postMessage communication between parent FundooNotes and embedded iframe preview widget with live sync.',
    color: '#FFF9D2',
    isPinned: false,
    isArchived: false,
    isTrash: false,
    reminder: null,
    labels: ['Fundoo'],
    collaborators: [],
    updatedAt: new Date(Date.now() - 90000000).toISOString()
  },
  {
    id: 'note-106',
    title: '📁 Archived Project Spec',
    description: 'This is an example archived note. Toggle between Notes, Archive, and Trash in the sidebar navigation.',
    color: '#EFEFF1',
    isPinned: false,
    isArchived: true,
    isTrash: false,
    reminder: null,
    labels: ['Work'],
    collaborators: [],
    updatedAt: new Date(Date.now() - 180000000).toISOString()
  }
];

export const INITIAL_USER = {
  id: 'user-001',
  name: 'Fundoo Admin',
  email: 'admin@fundoo.org',
  avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100'
};
