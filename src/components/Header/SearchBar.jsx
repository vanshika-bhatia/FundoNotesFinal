import React, { useRef, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Search, X } from 'lucide-react';
import { setSearchQuery, clearSearchQuery } from '../../store/uiSlice';

/**
 * Requirement: Header Search bar
 * Sub-Topic: Refs (Keyboard shortcut '/' to focus search input)
 */
export const SearchBar = () => {
  const dispatch = useDispatch();
  const searchQuery = useSelector((state) => state.ui.searchQuery);
  const searchInputRef = useRef(null);

  // Sub-Topic: Refs - Global keyboard listener to focus search when pressing '/'
  useEffect(() => {
    const handleKeyDown = (e) => {
      // If user presses '/' while not already in an input/textarea
      if (
        e.key === '/' &&
        document.activeElement.tagName !== 'INPUT' &&
        document.activeElement.tagName !== 'TEXTAREA'
      ) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleChange = (e) => {
    dispatch(setSearchQuery(e.target.value));
  };

  const handleClear = () => {
    dispatch(clearSearchQuery());
    searchInputRef.current?.focus();
  };

  return (
    <div className="search-bar-container">
      <button className="search-icon-btn" aria-label="Search" tabIndex="-1">
        <Search size={18} />
      </button>

      <input
        ref={searchInputRef}
        type="text"
        className="search-input"
        placeholder="Search notes, labels, or collaborators (Press '/' to focus)"
        value={searchQuery}
        onChange={handleChange}
      />

      {searchQuery && (
        <button
          className="search-clear-btn"
          onClick={handleClear}
          aria-label="Clear search"
          title="Clear search"
        >
          <X size={18} />
        </button>
      )}
    </div>
  );
};

export default SearchBar;
