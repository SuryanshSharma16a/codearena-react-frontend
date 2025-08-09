import React from 'react';
import { Link } from 'react-router-dom';

function Compete() {
  return (
    <main className="main-content">
      <h1>Upcoming Contests</h1>
      <div className="card" style={{ marginBottom: '25px' }}>
        <h3>Weekly Challenge #102</h3>
        <p>A 2-hour contest with 4 problems of varying difficulty. A great way to test your weekly progress!</p>
        <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}><strong>Starts:</strong> November 15, 2023, 18:00 GMT</p>
        {/* In a real app, this link would go to a contest-specific page */}
        <Link to="#" className="btn-secondary">Register Now</Link>
      </div>
      <div className="card">
        <h3>Algorithms Duel</h3>
        <p>A fast-paced 90-minute contest focused purely on algorithmic challenges. Are you fast enough?</p>
        <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}><strong>Starts:</strong> November 20, 2023, 15:00 GMT</p>
        <Link to="#" className="btn-secondary">Register Now</Link>
      </div>
    </main>
  );
}

export default Compete;