import { useCallback, useEffect, useState } from 'react';
import { api } from '../api/client';
import AdminInventory from '../components/AdminInventory';
import AdminRequests from '../components/AdminRequests';

const AdminDashboard = () => {
  const [items, setItems] = useState([]);
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setError('');
    try {
      const [inventory, all] = await Promise.all([api.getInventory(), api.getAllRequests()]);
      setItems(inventory);
      setRequests(all);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  if (loading) return <p className="loading">Loading...</p>;

  const pending = requests.filter((request) => request.status === 'PENDING').length;

  return (
    <>
      <h1>Admin Dashboard</h1>
      {error && (
        <div className="notice notice-error" role="alert">
          {error}{' '}
          <button type="button" className="btn btn-ghost" onClick={load}>
            Retry
          </button>
        </div>
      )}

      <div className="stats">
        <div className="card stat">
          <span className="stat-value">{items.length}</span>
          <span className="stat-label">Inventory items</span>
        </div>
        <div className="card stat">
          <span className="stat-value">{requests.length}</span>
          <span className="stat-label">Total requests</span>
        </div>
        <div className="card stat">
          <span className="stat-value">{pending}</span>
          <span className="stat-label">Pending requests</span>
        </div>
      </div>

      <section className="card">
        <h2>Manage Inventory</h2>
        <AdminInventory items={items} onChanged={load} />
      </section>

      <section className="card">
        <h2>All Requests</h2>
        <AdminRequests requests={requests} onChanged={load} />
      </section>
    </>
  );
};

export default AdminDashboard;
