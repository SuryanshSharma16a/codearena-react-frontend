// src/components/DashboardLayout.js
import React from 'react';
import { Outlet } from 'react-router-dom'; // Outlet renders the current route's component
import Sidebar from './Sidebar';

function DashboardLayout() {
  return (
    <div className="dashboard-body">
      <div className="dashboard-container">
        <Sidebar />
        {/* Mock Header for now */}
        <header className="dashboard-header">
          <div className="user-profile">
            <img src="https://i.pravatar.cc/40" alt="User Avatar" />
            <span>Jane Doe</span>
          </div>
        </header>
        <Outlet /> {/* Child routes like Dashboard, Profile will render here */}
      </div>
    </div>
  );
}

export default DashboardLayout;