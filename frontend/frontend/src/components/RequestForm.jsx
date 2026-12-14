import { useState } from 'react';
import { api } from '../api/client';
import Notice from './Notice';

const RequestForm = ({ items, onSubmitted }) => {
  const [itemId, setItemId] = useState('');
  const [quantity, setQuantity] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const selected = items.find((item) => item._id === itemId);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setSuccess('');

    if (!selected) {
      setError('Please select an item');
      return;
    }

    const amount = Number(quantity);
    if (quantity === '' || !Number.isInteger(amount) || amount < 1) {
      setError('Quantity must be a whole number of at least 1');
      return;
    }

    if (amount > selected.availableQuantity) {
      setError(`Only ${selected.availableQuantity} available for ${selected.name}`);
      return;
    }

    setSubmitting(true);
    try {
      await api.createRequest({ itemId, quantity: amount });
      setSuccess('Request submitted successfully');
      setItemId('');
      setQuantity('');
      await onSubmitted();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="form-grid" noValidate>
      <div className="field">
        <label htmlFor="request-item">Item</label>
        <select id="request-item" name="itemId" value={itemId} onChange={(event) => setItemId(event.target.value)}>
          <option value="">Select an item</option>
          {items.map((item) => (
            <option key={item._id} value={item._id} disabled={item.availableQuantity < 1}>
              {item.name} ({item.availableQuantity} available)
            </option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor="request-quantity">Quantity</label>
        <input
          id="request-quantity"
          name="quantity"
          type="number"
          min="1"
          max={selected ? selected.availableQuantity : undefined}
          value={quantity}
          onChange={(event) => setQuantity(event.target.value)}
        />
      </div>
      <div className="field field-action">
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting ? 'Submitting...' : 'Submit Request'}
        </button>
      </div>
      <div className="form-messages">
        <Notice type="error">{error}</Notice>
        <Notice type="success">{success}</Notice>
      </div>
    </form>
  );
};

export default RequestForm;
