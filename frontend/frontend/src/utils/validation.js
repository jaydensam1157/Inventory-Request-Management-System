const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const isValidEmail = (value) => emailPattern.test(value.trim());

export const validateItem = ({ name, quantity }) => {
  if (!name.trim()) return 'Item name is required';
  const amount = Number(quantity);
  if (quantity === '' || !Number.isInteger(amount) || amount < 0) {
    return 'Quantity must be a whole number of 0 or more';
  }
  return '';
};

const strengthLabels = ['', 'Weak', 'Fair', 'Good', 'Strong'];

export const passwordStrength = (value) => {
  if (!value) return { score: 0, label: '' };
  if (value.length < 6) return { score: 1, label: 'Too short' };
  let score = 1;
  if (value.length >= 10) score += 1;
  if (/[A-Z]/.test(value) && /[a-z]/.test(value)) score += 1;
  if (/\d/.test(value) && /[^A-Za-z0-9]/.test(value)) score += 1;
  return { score, label: strengthLabels[score] };
};
