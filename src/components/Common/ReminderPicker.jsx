import React, { useRef } from 'react';
import { Clock, Calendar } from 'lucide-react';
import { useClickOutside } from '../../hooks/useClickOutside';
import './Common.css';

export const ReminderPicker = ({ onSelect, onClose }) => {
  const pickerRef = useRef(null);
  useClickOutside(pickerRef, onClose, true);

  const options = [
    { label: 'Later today', time: '8:00 PM', desc: 'Today, 8:00 PM' },
    { label: 'Tomorrow', time: '8:00 AM', desc: 'Tomorrow, 8:00 AM' },
    { label: 'Next week', time: 'Mon, 8:00 AM', desc: 'Next Mon, 8:00 AM' }
  ];

  return (
    <div
      ref={pickerRef}
      className="reminder-picker-popover"
      onClick={(e) => e.stopPropagation()}
      role="menu"
    >
      <div className="reminder-menu-header">Reminder:</div>
      {options.map((opt) => (
        <button
          key={opt.label}
          type="button"
          className="reminder-menu-option"
          onClick={() => onSelect(opt.desc)}
        >
          <Clock size={14} className="rem-icon" />
          <div className="rem-text">
            <span>{opt.label}</span>
            <small>{opt.time}</small>
          </div>
        </button>
      ))}
    </div>
  );
};

export default ReminderPicker;
