import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { useSettings } from '../context/SettingsContext.jsx';
import Logo from './Logo.jsx';

function MenuIcon({ open = false }) {
  if (open) {
    return (
      <svg className="icon-svg" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M6 6l12 12M18 6L6 18" />
      </svg>
    );
  }
  return (
    <svg className="icon-svg" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg className="icon-svg" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20l-3.5-3.5" />
    </svg>
  );
}

export default function Header() {
  const { user, logout, isAdmin } = useAuth();
  const { brand } = useSettings();
  const [q, setQ] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const accountRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();
  const onStyles = location.pathname === '/styles';
  const activeCat = onStyles ? new URLSearchParams(location.search).get('category') || '' : null;
  const catClass = (cat) => `nav-link${activeCat === cat ? ' active' : ''}`;

  useEffect(() => {
    const onDoc = (e) => {
      if (accountRef.current && !accountRef.current.contains(e.target)) setAccountOpen(false);
    };
    document.addEventListener('click', onDoc);
    return () => document.removeEventListener('click', onDoc);
  }, []);

  const onSearch = (e) => {
    e.preventDefault();
    const term = q.trim();
    navigate(term ? `/styles?q=${encodeURIComponent(term)}` : '/styles');
    setMenuOpen(false);
    setSearchOpen(false);
  };

  const onLogout = async () => {
    setAccountOpen(false);
    await logout();
    navigate('/');
  };

  const close = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="header-inner">
        <button
          type="button"
          className="icon-btn menu-btn"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => { setMenuOpen((v) => !v); setSearchOpen(false); }}
        >
          <MenuIcon open={menuOpen} />
        </button>

        <Link to="/" className="logo" onClick={close} aria-label={`${brand} home`}>
          <Logo variant="responsive" alt={brand} />
        </Link>

        <nav className={`nav ${menuOpen ? 'nav-open' : ''}`} aria-label="Primary">
          <NavLink to="/" end onClick={close}>Home</NavLink>
          <Link to="/styles" onClick={close} className={catClass('')}>All Styles</Link>
          <Link to="/styles?category=men" onClick={close} className={catClass('men')}>Men</Link>
          <Link to="/styles?category=women" onClick={close} className={catClass('women')}>Women</Link>
          <Link to="/styles?category=traditional" onClick={close} className={catClass('traditional')}>Traditional</Link>
          <Link to="/styles?category=corporate" onClick={close} className={catClass('corporate')}>Corporate</Link>
          <NavLink to="/request" onClick={close}>Request a Style</NavLink>
        </nav>

        <div className={`search-panel ${searchOpen ? 'open' : ''}`}>
          <form className="search-form" onSubmit={onSearch} role="search">
            <label htmlFor="site-search" className="sr-only">Search styles</label>
            <input
              id="site-search"
              type="search"
              placeholder="Search styles"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              enterKeyHint="search"
            />
          </form>
        </div>

        <div className="header-actions">
          <button
            type="button"
            className="icon-btn search-toggle"
            aria-label="Search"
            aria-expanded={searchOpen}
            onClick={() => { setSearchOpen((v) => !v); setMenuOpen(false); }}
          >
            <SearchIcon />
          </button>

          <div className="account-menu header-desktop-only" ref={accountRef}>
            {user ? (
              <>
                <button
                  type="button"
                  className="icon-btn account-avatar"
                  aria-label="Account menu"
                  aria-expanded={accountOpen}
                  onClick={() => setAccountOpen((v) => !v)}
                >
                  <span className="avatar-initial">{(user.name || 'A').charAt(0).toUpperCase()}</span>
                </button>
                {accountOpen && (
                  <div className="account-dropdown" role="menu">
                    <Link to="/account" role="menuitem" onClick={() => setAccountOpen(false)}>Dashboard</Link>
                    {isAdmin && <Link to="/admin" role="menuitem" onClick={() => setAccountOpen(false)}>Admin</Link>}
                    <button type="button" role="menuitem" onClick={onLogout}>Logout</button>
                  </div>
                )}
              </>
            ) : (
              <Link to="/login" className="icon-btn account-link" aria-label="Account">Account</Link>
            )}
          </div>

          <Link to="/request" className="btn btn-primary header-cta header-desktop-only">Request a style</Link>
        </div>
      </div>
    </header>
  );
}
