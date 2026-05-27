import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Login({ setIsLoggedIn, setCurrentUser }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const response = await fetch('http://localhost:3001/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (data.success) {
        setMessage('✅ Login successful! Redirecting to Payments...');

        // Save login state
        const userData = { email: email };
        localStorage.setItem('currentUser', JSON.stringify(userData));

        // Update App state
        if (setIsLoggedIn) setIsLoggedIn(true);
        if (setCurrentUser) setCurrentUser(userData);

        // Redirect after short delay
        setTimeout(() => {
          navigate('/payment');
        }, 1500);
      } else {
        setMessage(`❌ ${data.error || 'Invalid email or password'}`);
      }
    } catch (err) {
      setMessage('❌ Backend not responding. Please make sure the backend server is running on port 3001.');
    }

    setLoading(false);
  };

  return (
    <div style={{ maxWidth: '440px', margin: '80px auto' }}>
      <div className="card">
        {/* Header */}
        <div className="card-header" style={{ padding: '3rem 2rem' }}>
          <div style={{ fontSize: '4rem', marginBottom: '16px' }}>🔐</div>
          <h2 style={{ fontSize: '2.2rem', marginBottom: '8px' }}>Welcome Back</h2>
          <p style={{ opacity: 0.9 }}>Sign in to your secure payments account</p>
        </div>

        {/* Form */}
        <div className="card-body" style={{ padding: '2.5rem' }}>
          <form onSubmit={handleLogin}>
            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: '#374151' }}>
                Email Address
              </label>
              <input
                type="email"
                className="input"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div style={{ marginBottom: '2rem' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: '#374151' }}>
                Password
              </label>
              <input
                type="password"
                className="input"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button 
              type="submit" 
              className="btn btn-primary" 
              disabled={loading}
              style={{ padding: '16px', fontSize: '1.1rem' }}
            >
              {loading ? 'Signing In...' : 'Sign In'}
            </button>
          </form>

          {/* Message Area */}
          {message && (
            <div 
              className="message" 
              style={{ 
                marginTop: '20px',
                background: message.includes('✅') ? '#d1fae5' : '#fee2e2', 
                color: message.includes('✅') ? '#166534' : '#991b1b',
                padding: '14px',
                borderRadius: '10px',
                textAlign: 'center'
              }}
            >
              {message}
            </div>
          )}

          {/* Register Link */}
          <p style={{ textAlign: 'center', marginTop: '28px', color: '#4b5563' }}>
            Don't have an account?{' '}
            <Link 
              to="/register" 
              style={{ color: '#1e40af', fontWeight: '600', textDecoration: 'none' }}
            >
              Register here
            </Link>
          </p>
        </div>
      </div>

      {/* Security Note */}
      <p style={{ textAlign: 'center', marginTop: '25px', color: '#6b7280', fontSize: '0.95rem' }}>
        🔒 All traffic is served securely • Passwords are protected with Argon2
      </p>
    </div>
  );
}

export default Login;