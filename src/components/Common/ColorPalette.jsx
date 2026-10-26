import React, { useRef } from 'react';
import { Check } from 'lucide-react';
import { NOTE_COLORS } from '../../services/mockData';
import { useClickOutside } from '../../hooks/useClickOutside';
import './Common.css';

/**
 * ColorPalette Component
 * Displays Google Keep color swatches.
 * Demonstrates:
 * 1. React.Fragment with key prop on list items
 * 2. Refs via useClickOutside hook to dismiss on outside click
 */
export const ColorPalette = ({ activeColor = '#FFFFFF', onSelect, onClose }) => {
  const paletteRef = useRef(null);
  useClickOutside(paletteRef, onClose, true);

  return (
    <div
      ref={paletteRef}
      className="color-palette-popover"
      onClick={(e) => e.stopPropagation()}
      role="menu"
    >
      <div className="color-swatches-grid">
        {NOTE_COLORS.map((c) => (
          <React.Fragment key={c.id}>
            <button
              type="button"
              className={`color-swatch-circle ${activeColor.toLowerCase() === c.hex.toLowerCase() ? 'active' : ''}`}
              style={{ backgroundColor: c.hex, borderColor: c.border }}
              onClick={() => onSelect(c.hex)}
              title={c.name}
              aria-label={c.name}
            >
              {activeColor.toLowerCase() === c.hex.toLowerCase() && (
                <Check size={12} color="#5f6368" />
              )}
            </button>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default ColorPalette;
