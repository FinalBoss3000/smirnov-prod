import React from 'react';
import ReactDOM from 'react-dom/client';
import '@fontsource-variable/heebo/wght.css';
import App from './App.jsx';
import { CONTACT_EMAIL } from './content/site';
import './index.css';

/* If something breaks while rendering, show a short message with a way to reach us,
   instead of a blank white page. */
class ErrorBoundary extends React.Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error) {
    console.error(error);
  }
  render() {
    if (!this.state.failed) return this.props.children;
    const en = document.documentElement.lang === 'en';
    return (
      <main dir={en ? 'ltr' : 'rtl'} style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: 24, fontFamily: 'sans-serif', textAlign: 'center' }}>
        <div>
          <p style={{ fontSize: 22, fontWeight: 700 }}>{en ? 'Something went wrong.' : 'משהו השתבש.'}</p>
          <p style={{ marginTop: 12 }}>
            <button type="button" onClick={() => location.reload()} style={{ padding: '10px 20px', borderRadius: 999, background: '#00D9FF', fontWeight: 700 }}>
              {en ? 'Reload the page' : 'רענון הדף'}
            </button>
          </p>
          <p style={{ marginTop: 12 }}>
            {en ? 'Or email us: ' : 'או כתבו לנו: '}
            <a href={`mailto:${CONTACT_EMAIL}`} dir="ltr">{CONTACT_EMAIL}</a>
          </p>
        </div>
      </main>
    );
  }
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </React.StrictMode>
);
