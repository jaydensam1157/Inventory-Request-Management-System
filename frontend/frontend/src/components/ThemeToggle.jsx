import { useState } from 'react';
import { MoonIcon, SunIcon } from './Icons';

const readTheme = () => document.documentElement.getAttribute('data-theme') || 'light';

const ThemeToggle = () => {
  const [theme, setTheme] = useState(readTheme);

  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    const root = document.documentElement;
    root.classList.add('theme-switching');
    root.setAttribute('data-theme', next);
    try {
      localStorage.setItem('irms_theme', next);
    } catch (error) {
      root.setAttribute('data-theme', next);
    }
    setTheme(next);
    window.setTimeout(() => root.classList.remove('theme-switching'), 450);
  };

  return (
    <button
      type="button"
      className="icon-btn theme-toggle"
      onClick={toggle}
      aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
      title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
    >
      <span className="theme-icon sun">
        <SunIcon size={18} />
      </span>
      <span className="theme-icon moon">
        <MoonIcon size={18} />
      </span>
    </button>
  );
};

export default ThemeToggle;
