import { NavLink, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

function HomeIcon() {
  return (
    <svg className="tab-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1v-9.5z" />
    </svg>
  );
}

function StylesIcon() {
  return (
    <svg className="tab-icon" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="4" y="4" width="7" height="7" rx="1" />
      <rect x="13" y="4" width="7" height="7" rx="1" />
      <rect x="4" y="13" width="7" height="7" rx="1" />
      <rect x="13" y="13" width="7" height="7" rx="1" />
    </svg>
  );
}

function RequestIcon() {
  return (
    <svg className="tab-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 5h16v11H9l-5 4V5z" />
      <path d="M8 9h8M8 12h5" />
    </svg>
  );
}

function ProfileIcon() {
  return (
    <svg className="tab-icon" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="8" r="3.25" />
      <path d="M5.5 19.5c1.8-3.2 4-4.75 6.5-4.75s4.7 1.55 6.5 4.75" />
    </svg>
  );
}

const HIDDEN_PREFIXES = ['/admin'];

export default function MobileBottomNav() {
  const { user, isAdmin } = useAuth();
  const { pathname } = useLocation();

  if (HIDDEN_PREFIXES.some((p) => pathname === p || pathname.startsWith(`${p}/`))) {
    return null;
  }

  const accountTo = isAdmin ? '/admin' : user ? '/account' : '/login';
  const stylesActive = pathname.startsWith('/styles') || pathname.startsWith('/style/');
  const requestActive = pathname.startsWith('/request');
  const accountActive =
    pathname.startsWith('/account') || pathname === '/login' || pathname === '/register';

  return (
    <nav className="mobile-bottom-nav" aria-label="App navigation">
      <NavLink to="/" end className={({ isActive }) => `tab-link${isActive ? ' active' : ''}`}>
        <HomeIcon />
        <span>Home</span>
      </NavLink>
      <NavLink to="/styles" className={() => `tab-link${stylesActive ? ' active' : ''}`}>
        <StylesIcon />
        <span>Styles</span>
      </NavLink>
      <NavLink to="/request" className={() => `tab-link${requestActive ? ' active' : ''}`}>
        <RequestIcon />
        <span>Request</span>
      </NavLink>
      <NavLink to={accountTo} className={() => `tab-link${accountActive ? ' active' : ''}`}>
        <ProfileIcon />
        <span>{isAdmin ? 'Admin' : 'Account'}</span>
      </NavLink>
    </nav>
  );
}
