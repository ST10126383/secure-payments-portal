const argon2 = require('argon2');

// Strong password hashing with Argon2id (memory-hard, recommended in 2026)
const hashPassword = async (password) => {
  return await argon2.hash(password, {
    type: argon2.argon2id,
    memoryCost: 65536,   // 64 MiB
    timeCost: 3,
    parallelism: 4
  });
};

const verifyPassword = async (password, hashedPassword) => {
  return await argon2.verify(hashedPassword, password);
};

// Strict RegEx whitelisting for all inputs
const regexPatterns = {
  username: /^[a-zA-Z0-9_]{4,30}$/,
  email: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
  password: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{12,}$/,
  amount: /^\d+(\.\d{1,2})?$/,
  currency: /^[A-Z]{3}$/,
  description: /^[a-zA-Z0-9\s.,!?()-]{5,200}$/
};

const validateInput = (field, value) => {
  if (!value || typeof value !== 'string') throw new Error(`Invalid ${field}`);
  const regex = regexPatterns[field];
  if (!regex || !regex.test(value.trim())) {
    throw new Error(`Invalid format for ${field}`);
  }
  return value.trim();
};

module.exports = { hashPassword, verifyPassword, validateInput, regexPatterns };