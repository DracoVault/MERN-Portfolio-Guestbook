import React from 'react';
import { Terminal } from 'lucide-react';

export default function Footer() {
  return (
    <footer
      style={{
        borderTop: '1px solid var(--border-color)',
        padding: '3rem 0',
        marginTop: '6rem',
        background: 'var(--glass-bg)',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        textAlign: 'center'
      }}
    >
      <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, fontFamily: 'var(--font-heading)' }}>
          <Terminal size={18} style={{ color: 'var(--accent-primary)' }} />
          <span>dhananjay<span style={{ color: 'var(--accent-primary)' }}>.dev</span></span>
        </div>

        <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
          © {new Date().getFullYear()} dhananjay.dev. All rights reserved.
        </p>

        <p style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>
          Designed and engineered with Node, Express, MongoDB, and React.
        </p>
      </div>
    </footer>
  );
}
