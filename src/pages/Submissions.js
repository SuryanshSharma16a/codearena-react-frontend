import React from 'react';

function Submissions() {
  return (
    <main className="main-content">
      <h1>My Submissions</h1>
      <div className="card">
        <h3>Submission History</h3>
        <table className="admin-table">
          <thead>
            <tr>
              <th>Problem Name</th>
              <th>Status</th>
              <th>Language</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><a href="#">Two Sum</a></td>
              <td><span className="status-accepted">Accepted</span></td>
              <td>Python 3</td>
              <td><a href="#" className="btn-secondary btn-small">View Code</a></td>
            </tr>
            <tr>
              <td><a href="#">Median of Two Sorted Arrays</a></td>
              <td><span className="status-rejected">Wrong Answer</span></td>
              <td>C++</td>
              <td><a href="#" className="btn-secondary btn-small">View Code</a></td>
            </tr>
            {/* Add more rows as needed */}
          </tbody>
        </table>
      </div>
    </main>
  );
}

export default Submissions;