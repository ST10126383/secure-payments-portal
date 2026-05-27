const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const argon2 = require('argon2');

const app = express();
const PORT = 3001;

// ====================== SHARED STORAGE ======================
const users = new Map();        // Customer users
const payments = [];            // Shared payments between portals

// ====================== SECURITY MIDDLEWARE ======================
app.use(helmet());
app.use(cors({
  origin: [
    'http://localhost:3000', 
    'https://localhost:3000',
    'http://localhost:3002', // Add your Employee portal's local address here
    'https://localhost:3002'
  ],
  credentials: true
}));
app.use(express.json({ limit: '10kb' }));

const authLimiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  max: 10,
  message: { error: 'Too many authentication attempts' }
});
app.use('/api/auth', authLimiter);

// ====================== PASSWORD SECURITY ======================
const hashPassword = async (password) => {
  return await argon2.hash(password, {
    type: argon2.argon2id,
    memoryCost: 65536,
    timeCost: 4,
    parallelism: 4
  });
};

const verifyPassword = async (hashed, password) => {
  return await argon2.verify(hashed, password);
};

// ====================== INPUT WHITELISTING ======================
const validateInput = (field, value) => {
  const str = String(value || '').trim();
  if (!str) throw new Error(`${field} is required`);

  const patterns = {
    username: /^[a-zA-Z0-9_]{4,30}$/,
    email: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    password: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{12,}$/,
    amount: /^\d+(\.\d{1,2})?$/,
    currency: /^[A-Z]{3}$/,
    beneficiaryName: /^[a-zA-Z\s.'-]{2,100}$/,
    accountNumber: /^[A-Z0-9]{8,34}$/,
    swiftCode: /^[A-Z]{6}[A-Z0-9]{2,5}$/,
  };

  if (!patterns[field] || !patterns[field].test(str)) {
    throw new Error(`Invalid ${field} format`);
  }
  return str;
};

// ====================== CUSTOMER ROUTES ======================
app.post('/api/auth/register', async (req, res) => {
  try {
    const { username, email, password } = req.body;
    validateInput('username', username);
    validateInput('email', email);
    validateInput('password', password);

    if (users.has(email)) return res.status(400).json({ error: 'User already exists' });

    const hashed = await hashPassword(password);
    users.set(email, { username, email, password: hashed });

    res.json({ success: true, message: 'Registration successful!' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    validateInput('email', email);
    validateInput('password', password);

    const user = users.get(email);
    if (!user || !(await verifyPassword(user.password, password))) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    res.json({ success: true, message: 'Login successful!' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Customer Payment - Save to shared storage
app.post('/api/payments/send', (req, res) => {
  try {
    const { beneficiaryName, accountNumber, swiftCode, amount, currency, description } = req.body;

    validateInput('beneficiaryName', beneficiaryName);
    validateInput('accountNumber', accountNumber);
    validateInput('swiftCode', swiftCode);
    validateInput('amount', amount);
    validateInput('currency', currency);

    const payment = {
      id: Date.now(),
      timestamp: new Date().toISOString(),
      beneficiaryName,
      accountNumber,
      swiftCode,
      amount: parseFloat(amount),
      currency,
      description: description || '',
      status: 'Processed'
    };

    payments.push(payment);

    res.json({ success: true, message: 'Payment processed successfully!', payment });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// ====================== EMPLOYEE ROUTES ======================
app.post('/api/employee/login', (req, res) => {
  const { email, password } = req.body;
  const employees = [
    { email: "admin@securepay.com", password: "AdminSecure2026!", fullName: "John Smith", role: "Administrator" },
    { email: "manager@securepay.com", password: "ManagerSecure2026!", fullName: "Sarah Johnson", role: "Senior Manager" },
    { email: "teller@securepay.com", password: "TellerSecure2026!", fullName: "Michael Brown", role: "Teller" }
  ];

  const employee = employees.find(e => e.email === email && e.password === password);
  if (!employee) return res.status(401).json({ error: 'Invalid employee credentials' });

  res.json({ success: true, employee });
});

app.get('/api/employee/payments', (req, res) => {
  res.json({ success: true, payments: payments });
});

app.listen(PORT, () => {
  console.log(`✅ Backend running on http://localhost:${PORT}`);
  console.log(`✅ Payments are shared between Customer and Employee portals`);
});

// Debug Route - Check if payments are saved
app.get('/api/debug/payments', (req, res) => {
  res.json({
    paymentCount: payments.length,
    payments: payments
  });
});