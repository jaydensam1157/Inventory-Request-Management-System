import { useCallback, useEffect, useRef, useState } from 'react';
import { api } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { greeting } from '../utils/format';
import Countdown from '../components/Countdown';
import { CheckCircleIcon, ClockIcon, FileTextIcon, PackageIcon, SendIcon } from '../components/Icons';
import InventoryView from '../components/InventoryView';
import RequestForm from '../components/RequestForm';
import RequestsTable from '../components/RequestsTable';
import SectionHeader from '../components/SectionHeader';
import { DashboardSkeleton } from '../components/Skeleton';
import StatCard from '../components/StatCard';

const StaffDashboard = () => {
  const { user } = useAuth();
  const [items, setItems] = useState([]);
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [preset, setPreset] = useState(null);
  const formRef = useRef(null);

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

  const handleRequestItem = (id) => {
    setPreset({ id, tick: Date.now() });
    if (formRef.current) formRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  if (loading) return <DashboardSkeleton stats={4} />;

  const inStock = items.filter((item) => item.availableQuantity > 0).length;
  const pending = requests.filter((request) => request.status === 'PENDING').length;
  const approved = requests.filter((request) => request.status === 'APPROVED').length;

  return (
    <div className="page">
      <div className="hero-banner">
        <div>
        <h1>Staff Dashboard</h1>
        <p>
          {greeting()}, {user.username} <span className="wave">🎅</span> Browse the stock and request what you need.
        </p>
        </div>
        <Countdown />
      </div>

      {error && (
        <div className="notice notice-error" role="alert">
          <span>{error}</span>
          <button type="button" className="btn btn-ghost btn-sm" onClick={load}>
            Retry
          </button>
        </div>
      )}

      <div className="stats">
        <StatCard index={0} tone="primary" icon={<PackageIcon size={24} />} label="Items in stock" value={inStock} />
        <StatCard index={1} tone="cyan" icon={<FileTextIcon size={24} />} label="My requests" value={requests.length} />
        <StatCard index={2} tone="amber" icon={<ClockIcon size={24} />} label="Pending" value={pending} />
        <StatCard index={3} tone="green" icon={<CheckCircleIcon size={24} />} label="Approved" value={approved} />
      </div>

      <section className="card" style={{ '--i': 4 }}>
        <SectionHeader icon={<PackageIcon size={20} />} title="Available Inventory" subtitle="Live stock, updated after every approval" />
        <InventoryView items={items} onRequest={handleRequestItem} />
      </section>

      <section className="card" style={{ '--i': 5 }} ref={formRef}>
        <SectionHeader icon={<SendIcon size={20} />} title="Request an Item" subtitle="Pick an item and a quantity" />
        <RequestForm items={items} preset={preset} onSubmitted={load} />
      </section>

      <section className="card" style={{ '--i': 6 }}>
        <SectionHeader icon={<FileTextIcon size={20} />} title="My Requests" subtitle="Track the status of everything you asked for" />
        <RequestsTable requests={requests} />
      </section>
    </div>
  );
};

export default StaffDashboard;
