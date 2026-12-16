import { useMemo, useState } from 'react';
import { api } from '../api/client';
import { validateItem } from '../utils/validation';
import ConfirmDialog from './ConfirmDialog';
import EmptyState from './EmptyState';
import { EditIcon, PackageIcon, PlusIcon, TrashIcon } from './Icons';
import Notice from './Notice';
import StockBar from './StockBar';
import { useToast } from './Toast';

const emptyForm = { name: '', description: '', quantity: '' };

const AdminInventory = ({ items, onChanged }) => {
  const toast = useToast();
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [draft, setDraft] = useState(emptyForm);
  const [pendingDelete, setPendingDelete] = useState(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const maxStock = useMemo(() => Math.max(1, ...items.map((item) => item.availableQuantity)), [items]);

  const updateForm = (field) => (event) => setForm({ ...form, [field]: event.target.value });
  const updateDraft = (field) => (event) => setDraft({ ...draft, [field]: event.target.value });

  const run = async (action, message) => {
    setError('');
    setBusy(true);
    try {
      await action();
      toast.success(message);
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
      return;
    }
    const ok = await run(
      () =>
        api.createItem({
          name: form.name.trim(),
          description: form.description.trim(),
          quantity: Number(form.quantity),
        }),
      'Item created successfully'
    );
    if (ok) setForm(emptyForm);
  };

  const startEdit = (item) => {
    setEditingId(item._id);
    setDraft({ name: item.name, description: item.description || '', quantity: String(item.availableQuantity) });
    setError('');
  };

  const handleSave = async () => {
    const problem = validateItem(draft);
    if (problem) {
      setError(problem);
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

  const confirmDelete = async () => {
    const item = pendingDelete;
    await run(() => api.deleteItem(item._id), 'Item deleted successfully');
    setPendingDelete(null);
  };

  return (
    <div>
      <form onSubmit={handleCreate} className="add-panel form-grid form-grid-4" noValidate>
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
            <PlusIcon size={16} />
            Add Item
          </button>
        </div>
      </form>

      <Notice type="error">{error}</Notice>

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
                <td colSpan="4">
                  <EmptyState icon={<PackageIcon size={28} />} title="No items yet" text="Add your first item above." />
                </td>
              </tr>
            )}
            {items.map((item, index) =>
              editingId === item._id ? (
                <tr key={item._id} className="editing" style={{ '--i': Math.min(index, 14) }}>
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
                      <button type="button" className="btn btn-primary btn-sm" disabled={busy} onClick={handleSave}>
                        Save
                      </button>
                      <button type="button" className="btn btn-ghost btn-sm" onClick={() => setEditingId(null)}>
                        Cancel
                      </button>
                    </div>
                  </td>
                </tr>
              ) : (
                <tr key={item._id} style={{ '--i': Math.min(index, 14) }}>
                  <td>
                    <div className="cell-item">
                      <span className="item-icon item-icon-sm">
                        <PackageIcon size={16} />
                      </span>
                      <strong>{item.name}</strong>
                    </div>
                  </td>
                  <td className="muted-cell">{item.description || '-'}</td>
                  <td>
                    <div className="qty-cell">
                      <strong>{item.availableQuantity}</strong>
                      <StockBar value={item.availableQuantity} max={maxStock} />
                    </div>
                  </td>
                  <td>
                    <div className="actions">
                      <button type="button" className="btn btn-ghost btn-sm" onClick={() => startEdit(item)}>
                        <EditIcon size={15} />
                        Edit
                      </button>
                      <button
                        type="button"
                        className="btn btn-danger btn-sm"
                        disabled={busy}
                        onClick={() => setPendingDelete(item)}
                      >
                        <TrashIcon size={15} />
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

      <ConfirmDialog
        open={Boolean(pendingDelete)}
        title="Delete this item?"
        message={pendingDelete ? `${pendingDelete.name} will be removed from the inventory. This cannot be undone.` : ''}
        confirmLabel="Delete"
        busy={busy}
        onConfirm={confirmDelete}
        onCancel={() => setPendingDelete(null)}
      />
    </div>
  );
};

export default AdminInventory;
