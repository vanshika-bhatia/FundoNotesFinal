import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Activity, Minimize2, Maximize2, Zap, Clock, Repeat } from 'lucide-react';
import { toggleProfilerHUD } from '../../store/uiSlice';
import './ProfilerHUD.css';

/**
 * Sub-Topic: Profiler
 * Displays live performance metrics captured by <React.Profiler>:
 * - phase ('mount' | 'update')
 * - actualDuration (time spent rendering the committed update)
 * - baseDuration (estimated time to render the entire subtree without memoization)
 * - renderCount (cumulative count of renders)
 */
export const ProfilerHUD = () => {
  const dispatch = useDispatch();
  const showHUD = useSelector((state) => state.ui.showProfilerHUD);
  const metrics = useSelector((state) => state.ui.profilerMetrics);
  const [isMinimized, setIsMinimized] = useState(false);

  if (!showHUD) return null;

  // Determine performance health rating
  let statusColor = '#34a853'; // Green: < 8ms
  let statusText = 'Optimal (<8ms)';
  if (metrics.actualDuration > 16) {
    statusColor = '#ea4335'; // Red: > 16ms (drops 60fps frame)
    statusText = 'Slow (>16ms)';
  } else if (metrics.actualDuration > 8) {
    statusColor = '#fbbc05'; // Yellow
    statusText = 'Moderate (8-16ms)';
  }

  return (
    <div className={`profiler-hud-container ${isMinimized ? 'minimized' : ''}`}>
      <div className="profiler-hud-header">
        <div className="profiler-hud-title">
          <Activity size={16} className="pulse-icon" />
          <span>React Profiler Live HUD</span>
        </div>
        <div className="profiler-hud-controls">
          <button
            className="hud-ctrl-btn"
            onClick={() => setIsMinimized(!isMinimized)}
            title={isMinimized ? 'Expand' : 'Minimize'}
          >
            {isMinimized ? <Maximize2 size={13} /> : <Minimize2 size={13} />}
          </button>
          <button
            className="hud-ctrl-btn close"
            onClick={() => dispatch(toggleProfilerHUD())}
            title="Close HUD"
          >
            ×
          </button>
        </div>
      </div>

      {!isMinimized && (
        <div className="profiler-hud-body">
          <div className="hud-metric-row">
            <span className="hud-label">Profiled Target:</span>
            <span className="hud-value target-id">{metrics.id || 'FundooNotesApp'}</span>
          </div>

          <div className="hud-metric-row">
            <span className="hud-label">Commit Phase:</span>
            <span className={`hud-badge phase-${metrics.phase}`}>
              {metrics.phase.toUpperCase()}
            </span>
          </div>

          <div className="hud-metric-row">
            <span className="hud-label">Actual Render:</span>
            <span className="hud-value duration-val" style={{ color: statusColor }}>
              <Zap size={13} /> {metrics.actualDuration} ms
            </span>
          </div>

          <div className="hud-metric-row">
            <span className="hud-label">Base Subtree:</span>
            <span className="hud-value">
              <Clock size={13} /> {metrics.baseDuration} ms
            </span>
          </div>

          <div className="hud-metric-row">
            <span className="hud-label">Total Renders:</span>
            <span className="hud-value">
              <Repeat size={13} /> #{metrics.renderCount}
            </span>
          </div>

          <div className="hud-status-strip">
            <div className="status-dot" style={{ backgroundColor: statusColor }} />
            <span>{statusText}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfilerHUD;
