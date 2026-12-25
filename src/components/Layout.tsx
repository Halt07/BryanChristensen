import { ReactNode, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { MENU, SITE } from '../site';
import { SocialLinks } from './SocialLinks';

/** The header, slide-out menu and footer around every page. */
export function Layout({ children }: { children: ReactNode }) {
  const menu = useRef<HTMLDialogElement>(null);
  const { pathname } = useLocation();
  useEffect(() => menu.current?.close(), [pathname]);

  return (
    <>
      <a className="skip" href="#main">Skip to main content</a>
      <header className="header">
        <div className="wrap">
          <Link to="/" className="display header-name">{SITE.name}</Link>
          <Link to="/new-releases" className="display header-link">New Releases</Link>
          <button type="button" className="menu-button" aria-label="Open menu" onClick={() => menu.current?.showModal()}>
            [ + ]
          </button>
        </div>
      </header>

      <dialog ref={menu} className="menu" aria-label="Menu" onClick={(e) => e.target === e.currentTarget && menu.current?.close()}>
        <div className="menu-panel">
          <div className="menu-top">
            <span>{SITE.name}</span>
            <button type="button" aria-label="Close menu" onClick={() => menu.current?.close()}>✕</button>
          </div>
          <nav>
            {MENU.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.to === '/'} onClick={() => menu.current?.close()}>
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </dialog>

      <main id="main">{children}</main>

      <footer className="wrap footer">
        <div>
          <Link to="/" className="footer-name">{SITE.name}</Link>
          <p>Contact the Author:<br /><a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
          <SocialLinks />
        </div>
        <div className="footer-end">
          <Link to="/privacy">Privacy Policy</Link>
          <p>© {new Date().getFullYear()} by {SITE.name}.</p>
        </div>
      </footer>
    </>
  );
}
