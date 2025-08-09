import React from 'react';

function AdminDashboard() {
  return (
    <main className="main-content">
      <h1>Contest Management</h1>

      <div className="card" style={{ marginBottom: '40px' }}>
        <h3>Create New Contest</h3>
        <form>
          <div className="input-group">
            <label htmlFor="contest-title">Contest Title</label>
            <input type="text" id="contest-title" name="contest-title" required />
          </div>
          <div className="input-group">
            <label htmlFor="start-time">Start Time</label>
            <input type="datetime-local" id="start-time" name="start-time" required />
          </div>
          <button type="submit" className="btn-primary">Create Contest</button>
        </form>
      </div>

      <div className="card">
        <h3>Existing Contests</h3>
        <table className="admin-table">
          <thead>
            <tr>
              <th>Contest Name</th>
              <th>Start Time</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Weekly Challenge #101</td>
              <td>2023-10-28 15:00</td>
              <td>
                <a href="#" className="btn-secondary btn-small">Edit</a>
                <a href="#" className="btn-danger btn-small">Delete</a>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </main>
  );
}

export default AdminDashboard;