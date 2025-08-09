// src/components/Sidebar.js
import React from 'react';
import { NavLink } from 'react-router-dom';

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        Code<span>Arena</span>
      </div>
      <ul className="sidebar-nav">
        <li><NavLink to="/dashboard">Dashboard</NavLink></li>
        <li><NavLink to="/practice">Practice</NavLink></li>
        <li><NavLink to="/compete">Compete</NavLink></li>
        <li><NavLink to="/leaderboard">Leaderboard</NavLink></li>
        <li><NavLink to="/submissions">Submissions</NavLink></li>
        <li><NavLink to="/profile">Profile</NavLink></li>
      </ul>
    </aside>
  );
}

export default Sidebar;