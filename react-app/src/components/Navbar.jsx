import { useEffect, useRef, useState } from 'react';
import { NAV_ITEMS } from '../data/portfolioData';
import { MoonIcon, SunIcon } from './Icons';

export default function Navbar({ isScrolled, activeSection, isDark, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (menuOpen && navRef.current && !navRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
      }
    };

    document.addEventListener('click', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('click', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <div className={`nav-shell${isScrolled ? ' is-scrolled' : ''}`}>
      <nav
        ref={navRef}
        id="mainNav"
        className={isScrolled ? 'scrolled' : ''}
        aria-label="Primary navigation"
      >
        <a href="#home" className="nav-logo">
          <span className="nav-logo-mark" aria-hidden="true">
            J
          </span>
          Jem
        </a>

        <ul className={`nav-links${menuOpen ? ' open' : ''}`} id="navLinks">
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={activeSection === item.id ? 'active' : ''}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="nav-actions">
          <button
            type="button"
            id="modeToggle"
            className="theme-btn"
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-pressed={isDark}
            onClick={onToggleTheme}
          >
            <span id="modeIcon" aria-hidden="true">
              {isDark ? <SunIcon /> : <MoonIcon />}
            </span>
          </button>

          <button
            type="button"
            id="navToggle"
            className={`nav-toggle${menuOpen ? ' open' : ''}`}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            aria-controls="navLinks"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>
    </div>
  );
}
