import React from 'react';
import { Link } from 'react-router-dom';

function Dashboard() {
  const user = { name: "Test User", email: "testuser@example.com" };

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: '50px' }}>
        <h1 style={{ fontSize: '2.8rem', color: '#1e40af' }}>
          Welcome back, {user.name.split(' ')[0]}!
        </h1>
        <p style={{ fontSize: '1.2rem', color: '#4b5563' }}>
          Your secure international payments portal
        </p>
      </div>

      {/* Security Banner */}
      <div style={{
        background: 'linear-gradient(135deg, #166534, #22c55e)',
        color: 'white',
        padding: '18px',
        borderRadius: '16px',
        textAlign: 'center',
        marginBottom: '40px',
        fontWeight: '600'
      }}>
        🔒 All traffic served over SSL • Passwords hashed with Argon2 • Inputs whitelisted with RegEx
      </div>

      <div style={{ display: 'flex', gap: '25px', flexWrap: 'wrap', justifyContent: 'center' }}>
        {/* Balance Card */}
        <div className="card" style={{ width: '340px', padding: '30px', textAlign: 'center' }}>
          <h3 style={{ color: '#64748b', marginBottom: '10px' }}>Available Balance</h3>
          <h2 style={{ fontSize: '2.8rem', color: '#166534', margin: '15px 0' }}>$12,458.75</h2>
          <p style={{ color: '#64748b' }}>USD • Ready for transfers</p>
        </div>

        {/* Quick Payment Card */}
        <div className="card" style={{ width: '340px', padding: '30px' }}>
          <h3 style={{ marginBottom: '20px' }}>Quick Actions</h3>
          <Link to="/payment" style={{
            display: 'block',
            background: '#dc3545',
            color: 'white',
            padding: '18px',
            textAlign: 'center',
            borderRadius: '14px',
            textDecoration: 'none',
            fontSize: '1.15rem',
            fontWeight: '600',
            marginBottom: '12px'
          }}>
            💸 Make New Payment
          </Link>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="card" style={{ marginTop: '40px', padding: '30px' }}>
        <h3 style={{ marginBottom: '20px' }}>Recent Activity</h3>
        <div style={{ lineHeight: '2.1' }}>
          <p><strong>Today</strong> — Sent €450 to Germany (Successful)</p>
          <p><strong>Yesterday</strong> — Received $2,300 from Client</p>
          <p><strong>Apr 18</strong> — Paid £1,200 to UK Supplier</p>
        </div>
      </div>

      <div style={{ textAlign: 'center', marginTop: '50px' }}>
        <Link to="/login" style={{ color: '#ef4444', fontWeight: '600', textDecoration: 'none' }}>
          ← Logout
        </Link>
      </div>
	             <div style={{ textAlign: 'center', marginTop: '60px' }}>
        <button 
          onClick={() => {
            if (window.confirm("Are you sure you want to logout?")) {
              localStorage.removeItem('currentUser');   // Clear stored user data
              alert("You have been logged out successfully.");
              window.location.href = "/login";
            }
          }}
          style={{ 
            color: '#ef4444', 
            fontWeight: '600', 
            fontSize: '1.1rem',
            background: 'none',
            border: '2px solid #ef4444',
            padding: '12px 30px',
            borderRadius: '12px',
            cursor: 'pointer'
          }}
        >
          ← Logout
        </button>
      </div>
    </div>
  );
}

export default Dashboard;