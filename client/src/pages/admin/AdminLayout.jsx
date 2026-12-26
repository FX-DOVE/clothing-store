import { NavLink, Outlet } from 'react-router-dom';

export default function AdminLayout() {
  return (
    <div className="page admin-page">
      <div className="account-header">
        <p className="eyebrow">Admin</p>
        <h1>Vins Fashion dashboard</h1>
      </div>
      <div className="account-layout">
        <nav className="account-nav" aria-label="Admin">
          <NavLink to="/admin" end>Overview</NavLink>
          <NavLink to="/admin/styles">Styles</NavLink>
          <NavLink to="/admin/requests">Requests</NavLink>
          <NavLink to="/admin/settings">Settings</NavLink>
          <NavLink to="/">← View website</NavLink>
        </nav>
        <div className="account-content">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
