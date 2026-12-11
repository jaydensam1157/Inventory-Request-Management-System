const mongoose = require('mongoose');

const isValidId = (id) => mongoose.isValidObjectId(id) && String(id).length === 24;

// Turns 5 or "5" into 5. Anything else (null, "", 2.5, "abc") becomes NaN.
const toInteger = (value) => {
  if (typeof value === 'number') return Number.isInteger(value) ? value : NaN;
  if (typeof value === 'string' && /^-?\d+$/.test(value.trim())) return parseInt(value, 10);
  return NaN;
};

module.exports = { isValidId, toInteger };
