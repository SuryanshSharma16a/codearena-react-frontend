import React from 'react';
import { Link } from 'react-router-dom';

function Login() {
  return (
    <div className="form-container">
      <h1>Welcome Back!</h1>
      <p>Login to continue your coding journey</p>
      
      {/* A real form would use useState and an onSubmit handler */}
      <form>
          <div className="input-group">
              <label htmlFor="email">Email</label>
              <input type="email" id="email" name="email" required />
          </div>
          <div className="input-group">
              <label htmlFor="password">Password</label>
              <input type="password" id="password" name="password" required />
          </div>
          {/* This Link simulates a successful login */}
          <Link to="/dashboard" className="btn-primary" style={{ display: 'block', textDecoration: 'none', lineHeight: '2.5' }}>
            Login
          </Link>
      </form>

      <div className="form-footer">
          <p>Don't have an account? <Link to="/signup">Sign Up</Link></p>
      </div>
    </div>
  );
}

export default Login;