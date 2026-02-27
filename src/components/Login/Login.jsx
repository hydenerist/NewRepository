import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email && password) {
      navigate('/dashboard');
    }
  };

  return (
    <div className="login-card">
      <div className="login-header">
        <h1>Welcome Back</h1>
        <p>Enter your credentials to access your account</p>
      </div>

      <form onSubmit={handleSubmit} className="login-form">
        <div className="input-field">
          <label>Email Address</label>
          <input 
            type="email" 
            placeholder="name@company.com" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required 
          />
        </div>

        <div className="input-field">
          <div className="label-row">
            <label>Password</label>
            <a href="#" className="forgot-link">Forgot?</a>
          </div>
          <input 
            type="password" 
            placeholder="••••••••" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required 
          />
        </div>

        <button type="submit" className="submit-btn">
          Sign In
        </button>

        <div className="login-footer">
          <p>Don't have an account? <a href="#">Create one</a></p>
        </div>
      </form>
    </div>
  );
};

export default Login;