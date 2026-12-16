import { useCallback, useEffect, useState } from 'react';
import { api } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { greeting } from '../utils/format';
import AdminInventory from '../components/AdminInventory';
import AdminRequests from '../components/AdminRequests';
import Countdown from '../components/Countdown';
import { CheckCircleIcon, ClockIcon, FileTextIcon, PackageIcon } from '../components/Icons';
import SectionHeader from '../components/SectionHeader';
import { DashboardSkeleton } from '../components/Skeleton';
import StatCard from '../components/StatCard';

const AdminDashboard = () => {
  const { user } = useAuth();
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

  if (loading) return <DashboardSkeleton stats={4} />;

  const pending = requests.filter((request) => request.status === 'PENDING').length;
  const approved = requests.filter((request) => request.status === 'APPROVED').length;

  return (
    <div className="page">
      <div className="hero-banner">
        <div>
        <h1>Admin Dashboard</h1>
        <p>
          {greeting()}, {user.username} <span className="wave">🎅</span> Manage stock and decide on requests.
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
        <StatCard index={0} tone="primary" icon={<PackageIcon size={24} />} label="Inventory items" value={items.length} />
        <StatCard index={1} tone="cyan" icon={<FileTextIcon size={24} />} label="Total requests" value={requests.length} />
        <StatCard index={2} tone="amber" icon={<ClockIcon size={24} />} label="Pending requests" value={pending} />
        <StatCard index={3} tone="green" icon={<CheckCircleIcon size={24} />} label="Approved" value={approved} />
      </div>

      <section className="card" style={{ '--i': 4 }}>
        <SectionHeader icon={<PackageIcon size={20} />} title="Manage Inventory" subtitle="Add, edit and remove items" />
        <AdminInventory items={items} onChanged={load} />
      </section>

      <section className="card" style={{ '--i': 5 }}>
        <SectionHeader icon={<FileTextIcon size={20} />} title="All Requests" subtitle="Approve or reject what staff have asked for" />
        <AdminRequests requests={requests} onChanged={load} />
      </section>
    </div>
  );
};

export default AdminDashboard;
