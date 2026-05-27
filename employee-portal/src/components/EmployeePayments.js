import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function EmployeePayments() {
  const navigate = useNavigate();
  const [employee, setEmployee] = useState(null);
  const [payments, setPayments] = useState([]);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const userData = localStorage.getItem('employeeUser');
    if (userData) {
      setEmployee(JSON.parse(userData));
      fetchPayments();
    } else {
      navigate('/employee-login');
    }
  }, [navigate]);

  const fetchPayments = async () => {
    setLoading(true);
    setMessage('');

    try {
      const response = await fetch('http://localhost:3001/api/employee/payments');

      if (!response.ok) {
        throw new Error('Server returned error');
      }

      const data = await response.json();
      setPayments(data.payments || []);
      
      if (data.payments && data.payments.length > 0) {
        setMessage(`Loaded ${data.payments.length} payment(s) successfully.`);
      } else {
        setMessage('No recent payments found.');
      }
    } catch (err) {
      console.error("Fetch failed:", err);
      setMessage('❌ Connection failed. Ensure your backend is running on port 3001.');
    }
    setLoading(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('employeeUser');
    navigate('/employee-login');
  };

  if (!employee) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', fontFamily: 'sans-serif', color: '#64748b' }}>
        <p>Loading session...</p>
      </div>
    );
  }

  // --- Inline CSS Styles object ---
  const styles = {
    container: {
      maxWidth: '1200px',
      margin: '40px auto',
      padding: '0 20px',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      color: '#1e293b'
    },
    header: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      borderBottom: '2px solid #e2e8f0',
      paddingBottom: '20px',
      marginBottom: '30px'
    },
    title: {
      margin: 0,
      fontSize: '24px',
      fontWeight: '700',
      color: '#0f172a'
    },
    logoutBtn: {
      padding: '8px 16px',
      backgroundColor: '#fee2e2',
      color: '#ef4444',
      border: 'none',
      borderRadius: '6px',
      fontWeight: '6px',
      cursor: 'pointer',
      transition: 'background 0.2s',
    },
    layout: {
      display: 'grid',
      gridTemplateColumns: '1fr 2fr',
      gap: '30px',
    },
    sidebarCard: {
      backgroundColor: '#ffffff',
      borderRadius: '12px',
      padding: '24px',
      boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.05), 0 2px 4px -2px rgb(0 0 0 / 0.05)',
      border: '1px solid #f1f5f9',
      height: 'fit-content'
    },
    mainCard: {
      backgroundColor: '#ffffff',
      borderRadius: '12px',
      padding: '24px',
      boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.05), 0 2px 4px -2px rgb(0 0 0 / 0.05)',
      border: '1px solid #f1f5f9',
    },
    metaLabel: {
      fontSize: '12px',
      textTransform: 'uppercase',
      letterSpacing: '0.05em',
      color: '#64748b',
      marginBottom: '4px'
    },
    metaValue: {
      fontSize: '16px',
      fontWeight: '6px',
      color: '#334155',
      marginBottom: '16px'
    },
    refreshBtn: {
      width: '100%',
      padding: '12px',
      backgroundColor: '#2563eb',
      color: '#ffffff',
      border: 'none',
      borderRadius: '8px',
      fontWeight: '600',
      fontSize: '14px',
      cursor: 'pointer',
      transition: 'background-color 0.2s',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      gap: '8px'
    },
    paymentList: {
      display: 'flex',
      flexDirection: 'column',
      gap: '16px',
      marginTop: '20px'
    },
    paymentItem: {
      padding: '20px',
      borderRadius: '8px',
      border: '1px solid #e2e8f0',
      backgroundColor: '#f8fafc',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    },
    amountText: {
      fontSize: '18px',
      fontWeight: '700',
      color: '#0f172a',
      textAlign: 'right'
    },
    badge: {
      display: 'inline-block',
      padding: '4px 8px',
      borderRadius: '4px',
      fontSize: '12px',
      fontWeight: '600',
      backgroundColor: '#dcfce7',
      color: '#15803d',
      marginTop: '6px'
    },
    message: {
      marginTop: '15px',
      padding: '10px',
      borderRadius: '6px',
      fontSize: '14px',
      textAlign: 'center',
    }
  };

  return (
    <div style={styles.container}>
      {/* Top Navigation / Header */}
      <header style={styles.header}>
        <div>
          <h2 style={styles.title}>SecurePay Internal</h2>
          <small style={{ color: '#64748b' }}>Transaction Monitoring System</small>
        </div>
        <button onClick={handleLogout} style={styles.logoutBtn}>
          Sign Out
        </button>
      </header>

      {/* Main Layout Split */}
      <div style={styles.layout}>
        
        {/* Left Column: Operator Context */}
        <aside style={styles.sidebarCard}>
          <h3 style={{ margin: '0 0 20px 0', fontSize: '18px', color: '#0f172a' }}>Operator Profile</h3>
          
          <div style={styles.metaLabel}>Full Name</div>
          <div style={styles.metaValue}>{employee.fullName}</div>
          
          <div style={styles.metaLabel}>Assigned Role</div>
          <div style={styles.metaValue}>{employee.role}</div>

          <div style={styles.metaLabel}>System Node</div>
          <div style={{ ...styles.metaValue, fontFamily: 'monospace', fontSize: '14px' }}>node_prod_3001</div>
          
          <hr style={{ border: 'none', borderTop: '1px solid #f1f5f9', margin: '20px 0' }} />

          <button 
            onClick={fetchPayments} 
            disabled={loading}
            style={{
              ...styles.refreshBtn,
              backgroundColor: loading ? '#93c5fd' : '#2563eb'
            }}
          >
            {loading ? 'Fetching...' : '↻ Refresh Ledger'}
          </button>

          {message && (
            <div style={{
              ...styles.message,
              backgroundColor: message.includes('❌') || message.includes('failed') ? '#fef2f2' : '#f0fdf4',
              color: message.includes('❌') || message.includes('failed') ? '#991b1b' : '#166534',
            }}>
              {message}
            </div>
          )}
        </aside>

        {/* Right Column: Dynamic Feed */}
        <main style={styles.mainCard}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
            <h3 style={{ margin: 0, fontSize: '18px', color: '#0f172a' }}>Live Transaction Feed</h3>
            <span style={{ fontSize: '13px', color: '#64748b', fontWeight: 500 }}>
              Total Records: {payments.length}
            </span>
          </div>

          <div style={styles.paymentList}>
            {payments.length > 0 ? (
              payments.slice().reverse().map((p, i) => (
                <div key={p.id || i} style={styles.paymentItem}>
                  <div>
                    <div style={{ fontWeight: '600', fontSize: '16px', color: '#1e293b' }}>
                      {p.beneficiaryName}
                    </div>
                    <div style={{ fontSize: '13px', color: '#64748b', marginTop: '4px' }}>
                      Acc: <span style={{ fontFamily: 'monospace', color: '#334155' }}>{p.accountNumber}</span> | SWIFT: <span style={{ fontFamily: 'monospace', color: '#334155' }}>{p.swiftCode}</span>
                    </div>
                    {p.description && (
                      <div style={{ fontSize: '13px', italic: 'true', color: '#94a3b8', marginTop: '4px' }}>
                        "{p.description}"
                      </div>
                    )}
                    <div style={{ fontSize: '11px', color: '#94a3b8', marginTop: '8px' }}>
                      {new Date(p.timestamp).toLocaleString()}
                    </div>
                  </div>

                  <div style={{ textAlign: 'right' }}>
                    <div style={styles.amountText}>
                      {p.amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} {p.currency}
                    </div>
                    <span style={styles.badge}>
                      ● {p.status}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <div style={{ textAlign: 'center', padding: '40px 0', color: '#94a3b8', border: '2px dashed #e2e8f0', borderRadius: '8px' }}>
                <p style={{ margin: 0, fontSize: '15px' }}>No transactions recorded in this session.</p>
                <small style={{ display: 'block', marginTop: '4px' }}>Submit a payment from the customer panel to populate.</small>
              </div>
            )}
          </div>
        </main>

      </div>
    </div>
  );
}

export default EmployeePayments;