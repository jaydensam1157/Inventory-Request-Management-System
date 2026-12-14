import { useCallback, useEffect, useState } from 'react';
import { api } from '../api/client';
import InventoryTable from '../components/InventoryTable';
import Notice from '../components/Notice';
import RequestForm from '../components/RequestForm';
import RequestsTable from '../components/RequestsTable';

const StaffDashboard = () => {
  const [items, setItems] = useState([]);
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setError('');
    try {
      const [inventory, mine] = await Promise.all([api.getInventory(), api.getMyRequests()]);
      setItems(inventory);
      setRequests(mine);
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

  return (
    <>
      <h1>Staff Dashboard</h1>
      {error && (
        <div className="notice notice-error" role="alert">
          {error}{' '}
          <button type="button" className="btn btn-ghost" onClick={load}>
            Retry
          </button>
        </div>
      )}

      <section className="card">
        <h2>Available Inventory</h2>
        <InventoryTable items={items} />
      </section>

      <section className="card">
        <h2>Request an Item</h2>
        <RequestForm items={items} onSubmitted={load} />
      </section>

      <section className="card">
        <h2>My Requests</h2>
        <RequestsTable requests={requests} />
      </section>
    </>
  );
};

export default StaffDashboard;
