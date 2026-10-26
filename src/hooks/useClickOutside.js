import { useEffect } from 'react';

/**
 * Custom Hook demonstrating React Refs:
 * Listens for mousedown / touchstart events outside the referenced DOM element
 * and executes the provided handler callback.
 * 
 * @param {React.RefObject} ref - Ref pointing to the DOM element to monitor
 * @param {Function} handler - Callback to invoke on click outside
 * @param {boolean} active - Whether the listener is active
 */
export const useClickOutside = (ref, handler, active = true) => {
  useEffect(() => {
    if (!active) return;

    const listener = (event) => {
      // Do nothing if clicking ref's element or descendant elements
      if (!ref.current || ref.current.contains(event.target)) {
        return;
      }
      // Also ignore clicks inside the portal-root if the portal is open
      const portalRoot = document.getElementById('portal-root');
      if (portalRoot && portalRoot.contains(event.target)) {
        return;
      }
      handler(event);
    };

    document.addEventListener('mousedown', listener);
    document.addEventListener('touchstart', listener);

    return () => {
      document.removeEventListener('mousedown', listener);
      document.removeEventListener('touchstart', listener);
    };
  }, [ref, handler, active]);
};

export default useClickOutside;
