import { useEffect, useState } from 'react';
import ReactDOM from 'react-dom';

/**
 * Sub-Topic: React Portal Component
 * Renders child components into the DOM node '#portal-root' located outside
 * the primary React application root, preventing CSS z-index and overflow clipping issues.
 * 
 * @param {Object} props
 * @param {React.ReactNode} props.children - Modal or popup contents to render
 * @param {string} [props.targetId='portal-root'] - Target DOM element id
 */
export const Portal = ({ children, targetId = 'portal-root' }) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Ensure target portal container exists in DOM
    let target = document.getElementById(targetId);
    if (!target && typeof document !== 'undefined') {
      target = document.createElement('div');
      target.id = targetId;
      document.body.appendChild(target);
    }
    return () => setMounted(false);
  }, [targetId]);

  if (!mounted || typeof document === 'undefined') {
    return null;
  }

  const portalElement = document.getElementById(targetId);
  return portalElement ? ReactDOM.createPortal(children, portalElement) : null;
};

export default Portal;
