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
