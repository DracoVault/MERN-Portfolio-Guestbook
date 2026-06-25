import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="theme-toggle-btn"
      aria-label="Toggle Theme"
      style={{
        background: 'transparent',
        border: 'none',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '8px',
        borderRadius: '50%',
        color: 'var(--text-primary)',
        transition: 'var(--transition-bounce)',
        outline: 'none',
      }}
      onMouseOver={(e) => {
        e.currentTarget.style.transform = 'scale(1.1) rotate(15deg)';
        e.currentTarget.style.backgroundColor = 'var(--border-color)';
      }}
      onMouseOut={(e) => {
        e.currentTarget.style.transform = 'scale(1) rotate(0deg)';
        e.currentTarget.style.backgroundColor = 'transparent';
      }}
    >
      {isDark ? (
        <Sun className="icon animate-spin-slow" size={20} style={{ color: 'var(--accent-warning)' }} />
      ) : (
        <Moon className="icon" size={20} style={{ color: 'var(--accent-primary)' }} />
      )}
    </button>
  );
}
