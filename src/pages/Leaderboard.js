import React from 'react';

function Leaderboard() {
  return (
    <main className="main-content">
      <h1>Global Leaderboard</h1>
      <div className="card">
        <h3>Top Coders</h3>
        <table className="admin-table">
          <thead>
            <tr>
              <th>Rank</th>
              <th>Username</th>
              <th>Rating</th>
              <th>Problems Solved</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1</td>
              <td><a href="#">AlphaCoder</a></td>
              <td>3250</td>
              <td>487</td>
            </tr>
            <tr>
              <td>2</td>
              <td><a href="#">BitWizard</a></td>
              <td>3198</td>
              <td>512</td>
            </tr>
            {/* Add more rows as needed */}
          </tbody>
        </table>
      </div>
    </main>
  );
}

export default Leaderboard;