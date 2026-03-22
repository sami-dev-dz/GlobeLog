import React, { useState, useEffect } from 'react';
import { Moon, Sun } from 'lucide-react';

const ThemeToggle = ({ style }) => {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('globelog-theme');
    if (stored === 'dark' || (!stored && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      setIsDark(true);
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      setIsDark(false);
      document.documentElement.setAttribute('data-theme', 'light');
    }
  }, []);

  const toggleTheme = () => {
    const nextTheme = !isDark ? 'dark' : 'light';
    setIsDark(!isDark);
    document.documentElement.setAttribute('data-theme', nextTheme);
    localStorage.setItem('globelog-theme', nextTheme);
  };

  return (
    <button 
      onClick={toggleTheme}
      aria-label="Toggle Theme"
      className="glass-panel"
      style={{
        width: '44px',
        height: '44px',
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        position: 'absolute',
        top: '1rem',
        right: '1rem',
        zIndex: 1000,
        overflow: 'hidden',
        border: 'none',
        boxShadow: '0 4px 15px var(--color-shadow)',
        ...style
      }}
      onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
      onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
    >
      <div style={{
         display: 'flex',
         flexDirection: 'column',
         alignItems: 'center',
         justifyContent: 'center',
         transition: 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
         transform: `translateY(${isDark ? '22px' : '-22px'})`
      }}>
        <Moon size={20} color="#f8fafc" style={{ marginBottom: '24px' }} />
        <Sun size={20} color="#f59e0b" style={{ marginTop: '2px' }} />
      </div>
    </button>
  );
};

export default ThemeToggle;
