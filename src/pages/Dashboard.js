import React from 'react';
import { Link } from 'react-router-dom'; // Use Link for internal navigation

function Dashboard() {
  // We are using JSX here, which looks like HTML
  // Note: 'class' is a reserved word in JS, so we use 'className' for CSS classes
  return (
    <main className="main-content">
      <h1>Welcome back, Jane!</h1>
      <div className="cards-grid">
        <div className="card">
          <h3>Practice Problems</h3>
          <p>Hone your skills with a vast collection of problems sorted by difficulty and topic.</p>
          <Link to="/practice" className="btn-secondary">Start Solving</Link>
        </div>
        <div className="card">
          <h3>Upcoming Contests</h3>
          <p>Ready for a challenge? Check out the schedule for upcoming contests and register now.</p>
          <Link to="/compete" className="btn-secondary">View Contests</Link>
        </div>
        <div className="card">
            <h3>My Submissions</h3>
            <p>Review your past solutions, analyze your performance, and learn from your mistakes.</p>
            <Link to="/submissions" className="btn-secondary">View History</Link>
        </div>
        <div className="card">
            <h3>Global Leaderboard</h3>
            <p>See where you stand among the best programmers in the world. Climb the ranks!</p>
            <Link to="/leaderboard" className="btn-secondary">View Ranks</Link>
        </div>
      </div>
    </main>
  );
}

// This line is crucial! It makes the component available for import.
export default Dashboard;