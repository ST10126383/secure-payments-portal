import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function EmployeeLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();

  // Static Pre-configured Employee Accounts (No Registration Allowed)
  const staticEmployees = [
    {
      email: "admin@securepay.com",
      password: "AdminSecure2026!",
      role: "Administrator",
      fullName: "John Smith"
    },
    {
      email: "manager@securepay.com",
      password: "ManagerSecure2026!",
      role: "Senior Manager",
      fullName: "Sarah Johnson"
    },
    {
      email: "teller@securepay.com",
      password: "TellerSecure2026!",
      role: "Teller",
      fullName: "Michael Brown"
    }
  ];

  const handleLogin = (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    const employee = staticEmployees.find(emp => 
      emp.email === email && emp.password === password
    );

    if (employee) {
      localStorage.setItem('employeeUser', JSON.stringify(employee));
      
      setMessage(`✅ Login successful! Welcome ${employee.fullName} (${employee.role})`);
      
      setTimeout(() => {
        navigate('/employee-payments');
      }, 1400);
    } else {
      setMessage('❌ Access Denied: Invalid employee credentials');
    }

    setLoading(false);
  };

  return (
    <div style={{ maxWidth: '460px', margin: '80px auto' }}>
      <div className="card">
        {/* Professional Header */}
        <div className="card-header" style={{ 
          background: 'linear-gradient(135deg, #1e3a8a, #3b82f6)',
          padding: '3rem 2rem',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '4rem', marginBottom: '12px' }}>🔐</div>
          <h2 style={{ fontSize: '2.2rem', marginBottom: '8px' }}>Employee Portal</h2>
          <p style={{ opacity: 0.9 }}>Secure Staff Access System</p>
        </div>

        <div className="card-body" style={{ padding: '2.5rem' }}>
          <form onSubmit={handleLogin}>
            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: '#374151' }}>
                Employee Email
              </label>
              <input
                type="email"
                className="input"
                placeholder="admin@securepay.com"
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
              {loading ? 'Authenticating...' : 'Login to Employee Portal'}
            </button>
          </form>

          {/* Status Message */}
          {message && (
            <div className="message" style={{ 
              marginTop: '20px',
              background: message.includes('✅') ? '#d1fae5' : '#fee2e2', 
              color: message.includes('✅') ? '#166534' : '#991b1b',
              padding: '14px',
              borderRadius: '10px',
              textAlign: 'center'
            }}>
              {message}
            </div>
          )}

          {/* Demo Credentials */}
          <div style={{ 
            marginTop: '25px', 
            padding: '15px', 
            background: '#f8fafc', 
            borderRadius: '10px',
            fontSize: '0.9rem',
            lineHeight: '1.6'
          }}>
            <strong>Demo Employee Accounts:</strong><br />
            • admin@securepay.com / AdminSecure2026!<br />
            • manager@securepay.com / ManagerSecure2026!<br />
            • teller@securepay.com / TellerSecure2026!
          </div>
        </div>
      </div>

      <p style={{ textAlign: 'center', marginTop: '25px', color: '#6b7280' }}>
        🔒 Secure Employee Access • No Registration Allowed
      </p>
    </div>
  );
}

export default EmployeeLogin;