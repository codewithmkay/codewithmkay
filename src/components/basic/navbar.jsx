
import { useEffect, useState } from 'react';
import { FiX } from 'react-icons/fi';

import { Arrow, navItems, socials } from '../home/shared';
import '../../styles/navbar.css';

function useNairobiTime() {
  const [time, setTime] = useState('');

  useEffect(() => {
    const update = () => {
      setTime(
        new Date().toLocaleTimeString('en-GB', {
          timeZone: 'Africa/Nairobi',
          hour: '2-digit',
          minute: '2-digit'
        })
      );
    };

    update();
    const interval = setInterval(update, 30000);

    return () => clearInterval(interval);
  }, []);

  return time;
}

export function TopBar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`topbar ${scrolled ? 'is-scrolled' : ''}`}>
      <a href="#home" className="topbar-logo" aria-label="MKay home">
        <span className="logo-text">mk<span>.</span></span>
      </a>

      <div className="topbar-availability">
        <span className="availability-indicator" />
        <span>AVAILABLE FOR PROJECTS</span>
      </div>

      <div className="topbar-location">
        <span>NAIROBI, KE</span>
        <span className="location-arrow">↗</span>
      </div>
    </header>
  );
}

export function BottomNavigation({ active = 'home' }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const time = useNairobiTime();

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };

    window.addEventListener('keydown', closeOnEscape);
    document.body.classList.toggle('menu-is-open', menuOpen);

    return () => {
      window.removeEventListener('keydown', closeOnEscape);
      document.body.classList.remove('menu-is-open');
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <div
        className={`menu-overlay ${menuOpen ? 'menu-visible' : ''}`}
        aria-hidden={!menuOpen}
      >
        <div className="menu-overlay-heading">
          <span>EXPLORE THE SITE</span>
          <span>MKAY / 2026</span>
        </div>

        <nav className="menu-overlay-links" aria-label="Full navigation">
          {navItems.map((item, index) => (
            <a
              href={item.href}
              key={item.label}
              onClick={closeMenu}
              tabIndex={menuOpen ? 0 : -1}
              className={
                active === item.href.slice(1) ? 'menu-link-active' : ''
              }
              style={{ '--menu-index': index }}
            >
              <span className="menu-item-number">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="menu-item-label">{item.label}</span>
              <span className="menu-item-note">{item.note}</span>
              <Arrow />
            </a>
          ))}
        </nav>

        <aside className="menu-aside">
          <div className="menu-aside-block">
            <span className="menu-aside-label">STATUS</span>
            <p className="menu-aside-status">
              <span className="availability-indicator" />
              Open to projects & roles
            </p>
          </div>

          <div className="menu-aside-block">
            <span className="menu-aside-label">SAY HELLO</span>
            <a
              className="menu-aside-email"
              href="mailto:jrkabogo@gmail.com"
              tabIndex={menuOpen ? 0 : -1}
            >
              jrkabogo@gmail.com <Arrow />
            </a>
          </div>

          <div className="menu-aside-block">
            <span className="menu-aside-label">ELSEWHERE</span>
            <div className="menu-aside-socials">
              {socials
                .filter((social) => social.label !== 'Email')
                .map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    tabIndex={menuOpen ? 0 : -1}
                  >
                    <Icon /> {label}
                  </a>
                ))}
            </div>
          </div>

          <div className="menu-aside-block">
            <span className="menu-aside-label">LOCAL TIME</span>
            <p className="menu-aside-time">
              {time || '--:--'} <small>NAIROBI · EAT</small>
            </p>
          </div>
        </aside>

        <div className="menu-overlay-footer">
          <span>SOFTWARE DEVELOPER</span>
          <span>NAIROBI, KENYA</span>
        </div>
      </div>

      <nav className="bottom-dock" aria-label="Quick navigation">
        <a
          href="#home"
          className={`dock-logo ${active === 'home' ? 'dock-active' : ''}`}
          onClick={closeMenu}
          aria-label="Back to top"
        >
          m.
        </a>

        <div className="dock-links">
          {[
            { label: 'Work', href: '#work' },
            { label: 'About', href: '#about' },
            { label: 'Expertise', href: '#expertise' }
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={
                active === item.href.slice(1) ? 'dock-link-active' : ''
              }
              onClick={closeMenu}
            >
              {item.label}
            </a>
          ))}
        </div>

        <button
          type="button"
          className={`dock-menu-button ${menuOpen ? 'dock-menu-open' : ''}`}
          onClick={() => setMenuOpen((value) => !value)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        >
          {menuOpen ? 'CLOSE' : 'MENU'}
          {menuOpen ? <FiX /> : <span className="dock-plus">+</span>}
        </button>
      </nav>
    </>
  );
}
