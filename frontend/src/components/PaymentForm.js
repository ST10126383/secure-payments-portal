import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function PaymentForm() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    sourceAccount: 'checking',
    beneficiaryName: '',
    accountNumber: '',
    swiftCode: '',
    amount: '',
    currency: 'USD',
    description: ''
  });

  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePayment = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const response = await fetch('http://localhost:3001/api/payments/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await response.json();
      
      setMessage(data.success 
        ? '✅ International Payment submitted successfully!' 
        : `❌ ${data.error || 'Payment failed'}`
      );
    } catch (err) {
      setMessage('❌ Failed to connect to backend. Make sure it is running on port 3001.');
    }
    setLoading(false);
  };

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to logout?")) {
      localStorage.removeItem('currentUser');
      navigate('/login');
    }
  };

  return (
    <div style={{ maxWidth: '680px', margin: '40px auto' }}>
      <div className="card">
        <div className="card-header">
          <div style={{ fontSize: '3.5rem', marginBottom: '12px' }}>🌍</div>
          <h2 style={{ fontSize: '2.1rem' }}>International Payment</h2>
          <p>Send money securely to any country</p>
        </div>

        <div className="card-body">
          <form onSubmit={handlePayment}>

            {/* Source Account */}
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: '#374151' }}>
                Source Account
              </label>
              <select
                name="sourceAccount"
                value={formData.sourceAccount}
                onChange={handleChange}
                className="input"
              >
                <option value="checking">Checking Account</option>
                <option value="savings">Savings Account</option>
              </select>
            </div>

            {/* Beneficiary Name */}
            <input
              type="text"
              name="beneficiaryName"
              className="input"
              placeholder="Beneficiary Full Name"
              value={formData.beneficiaryName}
              onChange={handleChange}
              required
            />

            {/* Account Number / IBAN */}
            <input
              type="text"
              name="accountNumber"
              className="input"
              placeholder="Account Number or IBAN"
              value={formData.accountNumber}
              onChange={handleChange}
              required
            />

            {/* SWIFT / BIC Code */}
            <input
              type="text"
              name="swiftCode"
              className="input"
              placeholder="SWIFT / BIC Code (e.g., ABSAZAJJ)"
              value={formData.swiftCode}
              onChange={handleChange}
              required
            />

            {/* Amount & Currency */}
            <div style={{ display: 'flex', gap: '12px', marginBottom: '20px' }}>
              <input
                type="number"
                name="amount"
                className="input"
                placeholder="Amount"
                value={formData.amount}
                onChange={handleChange}
                required
                style={{ flex: 1 }}
              />
              <select
                name="currency"
                value={formData.currency}
                onChange={handleChange}
                className="input"
                style={{ width: '160px' }}
              >
                <option value="USD">USD - US Dollar</option>
                <option value="EUR">EUR - Euro</option>
                <option value="GBP">GBP - British Pound</option>
                <option value="ZAR">ZAR - South African Rand</option>
                <option value="INR">INR - Indian Rupee</option>
                <option value="CNY">CNY - Chinese Yuan</option>
              </select>
            </div>

            {/* Description */}
            <textarea
              name="description"
              className="input"
              placeholder="Payment Description / Reference (Optional)"
              value={formData.description}
              onChange={handleChange}
              rows="3"
              style={{ resize: 'vertical' }}
            />

            <button 
              type="submit" 
              className="btn btn-primary" 
              disabled={loading}
              style={{ marginTop: '10px' }}
            >
              {loading ? 'Processing International Transfer...' : 'Send Secure Payment'}
            </button>
          </form>

          {message && (
            <div className="message" style={{ 
              background: message.includes('✅') ? '#d1fae5' : '#fee2e2', 
              color: message.includes('✅') ? '#166534' : '#991b1b',
              marginTop: '20px'
            }}>
              {message}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default PaymentForm;