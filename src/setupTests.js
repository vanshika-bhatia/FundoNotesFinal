import Enzyme from 'enzyme';
import AdapterPackage from '@cfaester/enzyme-adapter-react-18';

// Handle both CJS and ESM export shapes
const Adapter = AdapterPackage.default || AdapterPackage;

// Configure Enzyme with React 18 Adapter
Enzyme.configure({ adapter: new Adapter() });

// Suppress known Enzyme React 18 adapter findDOMNode deprecation warnings for clean test output
const originalError = console.error;
console.error = (...args) => {
  if (
    typeof args[0] === 'string' &&
    (args[0].includes('findDOMNode is deprecated') || args[0].includes('ReactDOM.render is no longer supported'))
  ) {
    return;
  }
  originalError(...args);
};

// Mock Storage API for Jest environment if needed
if (typeof window !== 'undefined') {
  // Ensure portal-root exists in jsdom test runs
  let portalRoot = document.getElementById('portal-root');
  if (!portalRoot) {
    portalRoot = document.createElement('div');
    portalRoot.setAttribute('id', 'portal-root');
    document.body.appendChild(portalRoot);
  }
}
