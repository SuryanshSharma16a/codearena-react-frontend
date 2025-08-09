import React from 'react';
import { Outlet, NavLink, Link } from 'react-router-dom';

function AdminLayout() {
  return (
    <div className="dashboard-body">
      <div className="dashboard-container">
        {/* Admin-specific Sidebar */}
        <aside className="sidebar">
          <div className="sidebar-logo">
            Admin<span>Panel</span>
          </div>
          <ul className="sidebar-nav">
            <li><NavLink to="/admin">Manage Contests</NavLink></li>
            <li><NavLink to="/admin/problems">Manage Problems</NavLink></li>
            <li><NavLink to="/admin/users">Manage Users</NavLink></li>
            <li><hr style={{ borderColor: 'var(--border-color)', margin: '10px 20px' }} /></li>
            <li><Link to="/dashboard" style={{textDecoration:'none'}}>Back to Site</Link></li>
          </ul>
        </aside>

        {/* Admin Header */}
        <header className="dashboard-header">
          <div className="user-profile">
            <img src="https://i.pravatar.cc/40?u=admin" alt="User Avatar" />
            <span>Admin</span>
          </div>
        </header>

        {/* This will render the specific admin page */}
        <Outlet />
      </div>
    </div>
  );
}

export default AdminLayout;