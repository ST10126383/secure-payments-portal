import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Register() {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: ''
  });
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const response = await fetch('http://localhost:3001/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (data.success) {
        setMessage('✅ Registration successful! Redirecting to Login page...');
        setTimeout(() => {
          navigate('/login');
        }, 1800);
      } else {
        setMessage(`❌ ${data.error || 'Registration failed'}`);
      }
    } catch (err) {
      setMessage('❌ Backend not responding. Make sure the backend server is running.');
    }

    setLoading(false);
  };

  return (
    <div style={{ maxWidth: '440px', margin: '60px auto' }}>
      <div className="card">
        {/* Header */}
        <div className="card-header" style={{ padding: '3rem 2rem' }}>
          <div style={{ fontSize: '4rem', marginBottom: '16px' }}>📝</div>
          <h2 style={{ fontSize: '2.2rem', marginBottom: '8px' }}>Create Account</h2>
          <p style={{ opacity: 0.9 }}>Join the Secure International Payments Portal</p>
        </div>

        {/* Form */}
        <div className="card-body" style={{ padding: '2.5rem' }}>
          <form onSubmit={handleRegister}>
            
            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: '#374151' }}>
                Username
              </label>
              <input
                type="text"
                name="username"
                className="input"
                placeholder="Choose a username (4-30 characters)"
                value={formData.username}
                onChange={handleChange}
                required
              />
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: '#374151' }}>
                Email Address
              </label>
              <input
                type="email"
                name="email"
                className="input"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div style={{ marginBottom: '2rem' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: '#374151' }}>
                Password 
                <span style={{ fontSize: '0.85rem', fontWeight: 'normal', color: '#6b7280', marginLeft: '8px' }}>
                  (12+ characters: A-Z, a-z, 0-9, @ $ ! % * ? &)
                </span>
              </label>
              <input
                type="password"
                name="password"
                className="input"
                placeholder="SecurePay2026!"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            <button 
              type="submit" 
              className="btn btn-success" 
              disabled={loading}
              style={{ padding: '16px', fontSize: '1.1rem' }}
            >
              {loading ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>

          {/* Status Message */}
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

          {/* Link to Login */}
          <p style={{ textAlign: 'center', marginTop: '28px', color: '#4b5563' }}>
            Already have an account?{' '}
            <Link 
              to="/login" 
              style={{ color: '#1e40af', fontWeight: '600', textDecoration: 'none' }}
            >
              Login here
            </Link>
          </p>
        </div>
      </div>

      {/* Security Footer Note */}
      <p style={{ textAlign: 'center', marginTop: '25px', color: '#6b7280', fontSize: '0.95rem' }}>
        🔒 Passwords are hashed with Argon2id • All inputs are whitelisted with RegEx
      </p>
    </div>
  );
}

export default Register;