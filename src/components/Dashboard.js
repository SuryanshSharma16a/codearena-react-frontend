// src/pages/Dashboard.js
import React from 'react';
import { Link } from 'react-router-dom'; // Use Link for internal navigation

function Dashboard() {
  return (
    <main className="main-content">
      <h1>Welcome back, Jane!</h1>
      <div className="cards-grid">
        <div className="card">
          <h3>Practice Problems</h3>
          <p>Hone your skills with a vast collection of problems...</p>
          <Link to="/practice" className="btn-secondary">Start Solving</Link>
        </div>
        <div className="card">
          <h3>Upcoming Contests</h3>
          <p>Ready for a challenge? Check out the schedule...</p>
          <Link to="/compete" className="btn-secondary">View Contests</Link>
        </div>
        {/* ... Add other cards similarly ... */}
      </div>
    </main>
  );
}

export default Dashboard;