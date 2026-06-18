import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Gracefully intercept and suppress browser extension errors (like MetaMask failing within sandboxed iFrame)
if (typeof window !== 'undefined') {
  const isMetaMaskError = (msg: string | undefined): boolean => {
    if (!msg) return false;
    const lower = msg.toLowerCase();
    return (
      lower.includes('metamask') ||
      lower.includes('ethereum') ||
      lower.includes('wallet') ||
      lower.includes('rpc') ||
      lower.includes('provider')
    );
  };

  window.addEventListener('error', (event) => {
    if (isMetaMaskError(event.message) || isMetaMaskError(event.error?.message)) {
      event.preventDefault();
      event.stopPropagation();
    }
  }, true);

  window.addEventListener('unhandledrejection', (event) => {
    const reason = event.reason;
    const reasonMsg = reason?.message || (typeof reason === 'string' ? reason : '');
    if (isMetaMaskError(reasonMsg)) {
      event.preventDefault();
      event.stopPropagation();
    }
  }, true);
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

