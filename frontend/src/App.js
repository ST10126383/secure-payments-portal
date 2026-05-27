import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import Login from './components/Login';
import Register from './components/Register';
import PaymentForm from './components/PaymentForm';
import './App.css';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  // Check login status when app loads
  useEffect(() => {
    const user = localStorage.getItem('currentUser');
    if (user) {
      setIsLoggedIn(true);
      setCurrentUser(JSON.parse(user));
    }
  }, []);

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to logout?")) {
      localStorage.removeItem('currentUser');
      setIsLoggedIn(false);
      setCurrentUser(null);
      window.location.href = '/login';
    }
  };

  return (
    <Router>
      <div>
        {/* Navbar */}
        <nav className="navbar">
          <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h1>💰 SecurePay</h1>
            
            <div className="nav-links" style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
              <Link to="/register">Register</Link>
              <Link to="/login">Login</Link>
              <Link to="/payment">Payments</Link>
              
              {isLoggedIn && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                  <span style={{ color: '#1e40af', fontWeight: '500' }}>
                    Hello, {currentUser?.email?.split('@')[0] || 'User'}
                  </span>
                  <button 
                    onClick={handleLogout}
                    style={{
                      background: '#ef4444',
                      color: 'white',
                      border: 'none',
                      padding: '8px 18px',
                      borderRadius: '8px',
                      fontSize: '0.95rem',
                      cursor: 'pointer'
                    }}
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </nav>

        <div className="page-container">
          <Routes>
            <Route path="/" element={<Navigate to="/register" />} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login setIsLoggedIn={setIsLoggedIn} setCurrentUser={setCurrentUser} />} />
            
            {/* Protected Route - Payments Page */}
            <Route 
              path="/payment" 
              element={
                isLoggedIn ? 
                  <PaymentForm /> : 
                  <Navigate to="/login" replace />
              } 
            />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;