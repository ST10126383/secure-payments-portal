import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import EmployeeLogin from './components/EmployeeLogin';
import EmployeePayments from './components/EmployeePayments';
import './App.css';

function App() {
  return (
    <Router>
      <div>
        {/* Employee Portal Navbar */}
        <nav className="navbar" style={{ background: '#1e3a8a', color: 'white', padding: '1rem 2rem' }}>
          <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span style={{ fontSize: '2rem' }}>👔</span>
              <h1 style={{ margin: 0, fontSize: '1.75rem' }}>SecurePay - Employee Portal</h1>
            </div>
            
            <div style={{ display: 'flex', gap: '25px' }}>
              <Link to="/employee-login" style={{ color: 'white', textDecoration: 'none' }}>Login</Link>
              <Link to="/employee-payments" style={{ color: 'white', textDecoration: 'none' }}>Process Payments</Link>
            </div>
          </div>
        </nav>

        <div className="page-container">
          <Routes>
            <Route path="/" element={<Navigate to="/employee-login" />} />
            <Route path="/employee-login" element={<EmployeeLogin />} />
            <Route path="/employee-payments" element={<EmployeePayments />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;