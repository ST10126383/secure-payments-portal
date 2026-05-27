import React from 'react';

function Dashboard() {
  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
      <h1>Welcome to Your Secure Dashboard</h1>
      <p>You are logged in to the International Payments Portal.</p>
      
      <div style={{ 
        background: 'white', 
        padding: '30px', 
        borderRadius: '10px', 
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
        marginTop: '30px'
      }}>
        <h2>Quick Actions</h2>
        <a href="/payment" style={{ 
          display: 'inline-block', 
          background: '#dc3545', 
          color: 'white', 
          padding: '15px 30px', 
          textDecoration: 'none',
          borderRadius: '8px',
          marginTop: '20px',
          fontSize: '18px'
        }}>
          Make a New International Payment
        </a>
      </div>

      <p style={{ marginTop: '40px', color: '#666' }}>
        All traffic is served over SSL • Passwords are protected • Inputs are whitelisted
      </p>
    </div>
  );
}

export default Dashboard;