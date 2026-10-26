import React from 'react';

/**
 * Main Topic: Render Props Pattern
 * 
 * FilteredNotesRenderer encapsulates all the complex filtering logic:
 * - Filtering notes by category (Active Notes, Reminders, Archive, Trash)
 * - Filtering notes by Label name
 * - Filtering notes by Header Live Search query (in title, description, or collaborator email)
 * - Separating notes into Pinned and Other lists
 * 
 * Instead of hardcoding UI rendering inside this component, it delegates UI rendering
 * to the consumer function provided via the `children` or `render` prop.
 * 
 * Example usage:
 * <FilteredNotesRenderer notes={notes} searchQuery={searchQuery} filterType="notes">
 *   {({ pinnedNotes, otherNotes, totalCount, hasMatches, isEmpty }) => (
 *     <div>...custom JSX rendering...</div>
 *   )}
 * </FilteredNotesRenderer>
 */
export const FilteredNotesRenderer = ({
  notes = [],
  searchQuery = '',
  filterType = 'notes',
  labelFilter = null,
  collaboratorFilter = null,
  render,
  children
}) => {
  // Normalize search query
  const query = (searchQuery || '').trim().toLowerCase();

  // Step 1: Filter by route/category
  let filtered = notes.filter((note) => {
    if (filterType === 'trash') {
      return note.isTrash;
    }
    if (filterType === 'archive') {
      return note.isArchived && !note.isTrash;
    }
    if (filterType === 'reminders') {
      return !note.isTrash && !note.isArchived && Boolean(note.reminder);
    }
    if (filterType === 'label') {
      return (
        !note.isTrash &&
        !note.isArchived &&
        note.labels &&
        note.labels.some((l) => l.toLowerCase() === (labelFilter || '').toLowerCase())
      );
    }
    // Default 'notes' tab: active, non-archived, non-trash
    return !note.isArchived && !note.isTrash;
  });

  // Step 2: Filter by collaborator if specified
  if (collaboratorFilter) {
    filtered = filtered.filter(
      (note) =>
        note.collaborators &&
        note.collaborators.some(
          (c) => c.email.toLowerCase() === collaboratorFilter.toLowerCase()
        )
    );
  }

  // Step 3: Filter by Live Header Search Bar Query (title, description, or labels)
  if (query) {
    filtered = filtered.filter((note) => {
      const matchTitle = (note.title || '').toLowerCase().includes(query);
      const matchDesc = (note.description || '').toLowerCase().includes(query);
      const matchLabels = note.labels && note.labels.some((l) => l.toLowerCase().includes(query));
      const matchCollab =
        note.collaborators &&
        note.collaborators.some(
          (c) =>
            (c.name && c.name.toLowerCase().includes(query)) ||
            (c.email && c.email.toLowerCase().includes(query))
        );
      return matchTitle || matchDesc || matchLabels || matchCollab;
    });
  }

  // Step 4: Separate into Pinned and Other notes (Google Keep behavior)
  const pinnedNotes = filtered.filter((n) => n.isPinned);
  const otherNotes = filtered.filter((n) => !n.isPinned);

  const renderPayload = {
    filteredNotes: filtered,
    pinnedNotes,
    otherNotes,
    totalCount: filtered.length,
    hasMatches: filtered.length > 0,
    isEmpty: notes.length === 0,
    searchQuery: query,
    filterType
  };

  // Support both `children` as a function or explicit `render` prop
  const renderFn = typeof children === 'function' ? children : render;

  if (typeof renderFn === 'function') {
    return renderFn(renderPayload);
  }

  return null;
};

export default FilteredNotesRenderer;
