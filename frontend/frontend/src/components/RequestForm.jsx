import { useEffect, useState } from 'react';
import { api } from '../api/client';
import { burstConfetti } from '../effects';
import { MinusIcon, PackageIcon, PlusIcon, SendIcon } from './Icons';
import Notice from './Notice';
import StockBar from './StockBar';
import { useToast } from './Toast';

const RequestForm = ({ items, preset, onSubmitted }) => {
  const toast = useToast();
  const [itemId, setItemId] = useState('');
  const [quantity, setQuantity] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (preset) {
      setItemId(preset.id);
      setQuantity((current) => current || '1');
      setError('');
    }
  }, [preset]);

  const selected = items.find((item) => item._id === itemId);
  const maxStock = Math.max(1, ...items.map((item) => item.availableQuantity));
  const amount = Number(quantity);
  const overLimit = Boolean(selected) && quantity !== '' && amount > selected.availableQuantity;

  const step = (delta) => {
    const base = quantity !== '' && Number.isInteger(amount) ? amount : 0;
    const limit = selected ? Math.max(selected.availableQuantity, 1) : Infinity;
    setQuantity(String(Math.min(Math.max(base + delta, 1), limit)));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    if (!selected) {
      setError('Please select an item');
      return;
    }

    if (quantity === '' || !Number.isInteger(amount) || amount < 1) {
      setError('Quantity must be a whole number of at least 1');
      return;
    }

    if (amount > selected.availableQuantity) {
      setError(`Only ${selected.availableQuantity} available for ${selected.name}`);
      return;
    }

    const trigger = event.nativeEvent ? event.nativeEvent.submitter : null;
    let point = null;
    if (trigger) {
      const rect = trigger.getBoundingClientRect();
      point = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
    }

    setSubmitting(true);
    try {
      await api.createRequest({ itemId, quantity: amount });
      toast.success('Request submitted successfully');
      burstConfetti(point);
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
    <form onSubmit={handleSubmit} className="request-form" noValidate>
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
        <div className={`stepper ${overLimit ? 'invalid' : ''}`}>
          <button type="button" aria-label="Decrease quantity" onClick={() => step(-1)}>
            <MinusIcon size={16} />
          </button>
          <input
            id="request-quantity"
            name="quantity"
            type="number"
            min="1"
            max={selected ? selected.availableQuantity : undefined}
            value={quantity}
            onChange={(event) => setQuantity(event.target.value)}
          />
          <button type="button" aria-label="Increase quantity" onClick={() => step(1)}>
            <PlusIcon size={16} />
          </button>
        </div>
      </div>

      <div className="field field-action">
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting ? (
            <>
              <span className="spinner" />
              Submitting...
            </>
          ) : (
            <>
              <SendIcon size={16} />
              Submit Request
            </>
          )}
        </button>
      </div>

      {selected && (
        <div className="preview" key={selected._id}>
          <span className="item-icon">
            <PackageIcon size={22} />
          </span>
          <div className="preview-body">
            <strong>{selected.name}</strong>
            <span>{selected.description || 'No description'}</span>
          </div>
          <div className="preview-stock">
            <span className="qty-label">Available Quantity</span>
            <strong>{selected.availableQuantity}</strong>
            <StockBar value={selected.availableQuantity} max={maxStock} />
          </div>
        </div>
      )}

      <div className="form-messages">
        {overLimit && <p className="hint-danger">Only {selected.availableQuantity} available</p>}
        <Notice type="error">{error}</Notice>
      </div>
    </form>
  );
};

export default RequestForm;
