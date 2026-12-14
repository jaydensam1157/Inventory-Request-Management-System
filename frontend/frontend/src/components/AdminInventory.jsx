import { useState } from 'react';
import { api } from '../api/client';
import { validateItem } from '../utils/validation';
import Notice from './Notice';

const emptyForm = { name: '', description: '', quantity: '' };

const AdminInventory = ({ items, onChanged }) => {
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [draft, setDraft] = useState(emptyForm);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [busy, setBusy] = useState(false);

  const updateForm = (field) => (event) => setForm({ ...form, [field]: event.target.value });
  const updateDraft = (field) => (event) => setDraft({ ...draft, [field]: event.target.value });

  const run = async (action, message) => {
    setError('');
    setSuccess('');
    setBusy(true);
    try {
      await action();
      setSuccess(message);
      await onChanged();
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    } finally {
      setBusy(false);
    }
  };

  const handleCreate = async (event) => {
    event.preventDefault();
    const problem = validateItem(form);
    if (problem) {
      setError(problem);
      setSuccess('');
      return;
    }
    const ok = await run(
      () => api.createItem({ name: form.name.trim(), description: form.description.trim(), quantity: Number(form.quantity) }),
      'Item created successfully'
    );
    if (ok) setForm(emptyForm);
  };

  const startEdit = (item) => {
    setEditingId(item._id);
    setDraft({ name: item.name, description: item.description || '', quantity: String(item.availableQuantity) });
    setError('');
    setSuccess('');
  };

  const handleSave = async () => {
    const problem = validateItem(draft);
    if (problem) {
      setError(problem);
      setSuccess('');
      return;
    }
    const ok = await run(
      () =>
        api.updateItem(editingId, {
          name: draft.name.trim(),
          description: draft.description.trim(),
          quantity: Number(draft.quantity),
        }),
      'Item updated successfully'
    );
    if (ok) setEditingId(null);
  };

  const handleDelete = async (item) => {
    if (!window.confirm(`Delete ${item.name}?`)) return;
    await run(() => api.deleteItem(item._id), 'Item deleted successfully');
  };

  return (
    <div>
      <form onSubmit={handleCreate} className="form-grid form-grid-4" noValidate>
        <div className="field">
          <label htmlFor="new-name">Name</label>
          <input id="new-name" name="name" type="text" value={form.name} onChange={updateForm('name')} />
        </div>
        <div className="field">
          <label htmlFor="new-description">Description</label>
          <input
            id="new-description"
            name="description"
            type="text"
            value={form.description}
            onChange={updateForm('description')}
          />
        </div>
        <div className="field">
          <label htmlFor="new-quantity">Quantity</label>
          <input
            id="new-quantity"
            name="quantity"
            type="number"
            min="0"
            value={form.quantity}
            onChange={updateForm('quantity')}
          />
        </div>
        <div className="field field-action">
          <button type="submit" className="btn btn-primary" disabled={busy}>
            Add Item
          </button>
        </div>
      </form>

      <Notice type="error">{error}</Notice>
      <Notice type="success">{success}</Notice>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Item</th>
              <th>Description</th>
              <th>Available Quantity</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.length === 0 && (
              <tr>
                <td colSpan="4" className="empty">
                  No items yet
                </td>
              </tr>
            )}
            {items.map((item) =>
              editingId === item._id ? (
                <tr key={item._id}>
                  <td>
                    <input type="text" aria-label="Name" value={draft.name} onChange={updateDraft('name')} />
                  </td>
                  <td>
                    <input
                      type="text"
                      aria-label="Description"
                      value={draft.description}
                      onChange={updateDraft('description')}
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      min="0"
                      aria-label="Quantity"
                      value={draft.quantity}
                      onChange={updateDraft('quantity')}
                    />
                  </td>
                  <td>
                    <div className="actions">
                      <button type="button" className="btn btn-primary" disabled={busy} onClick={handleSave}>
                        Save
                      </button>
                      <button type="button" className="btn btn-ghost" onClick={() => setEditingId(null)}>
                        Cancel
                      </button>
                    </div>
                  </td>
                </tr>
              ) : (
                <tr key={item._id}>
                  <td>{item.name}</td>
                  <td>{item.description || '-'}</td>
                  <td>{item.availableQuantity}</td>
                  <td>
                    <div className="actions">
                      <button type="button" className="btn btn-ghost" onClick={() => startEdit(item)}>
                        Edit
                      </button>
                      <button type="button" className="btn btn-danger" disabled={busy} onClick={() => handleDelete(item)}>
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              )
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminInventory;
