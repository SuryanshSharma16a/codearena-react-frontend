import React from 'react';
import { Link } from 'react-router-dom';

function SignUp() {
  return (
    <div className="form-container">
        <h1>Create Your Account</h1>
        <p>Join the largest community of coders</p>
        
        <form>
             <div className="input-group">
                <label htmlFor="username">Username</label>
                <input type="text" id="username" name="username" required />
            </div>
            <div className="input-group">
                <label htmlFor="email">Email</label>
                <input type="email" id="email" name="email" required />
            </div>
            <div className="input-group">
                <label htmlFor="password">Password</label>
                <input type="password" id="password" name="password" required />
            </div>
            {/* This Link simulates a successful signup */}
            <Link to="/dashboard" className="btn-primary" style={{ display: 'block', textDecoration: 'none', lineHeight: '2.5' }}>
              Create Account
            </Link>
        </form>

        <div className="form-footer">
            <p>Already have an account? <Link to="/login">Login</Link></p>
        </div>
    </div>
  );
}

export default SignUp;