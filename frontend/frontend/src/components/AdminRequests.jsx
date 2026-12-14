import { useState } from 'react';
import { api } from '../api/client';
import Notice from './Notice';
import RequestsTable from './RequestsTable';

const filters = ['ALL', 'PENDING', 'APPROVED', 'REJECTED'];

const AdminRequests = ({ requests, onChanged }) => {
  const [filter, setFilter] = useState('ALL');
  const [remarks, setRemarks] = useState({});
  const [busyId, setBusyId] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const visible = filter === 'ALL' ? requests : requests.filter((request) => request.status === filter);

  const handleDecide = async (request, action) => {
    setError('');
    setSuccess('');
    setBusyId(request._id);
    try {
      if (action === 'approve') {
        await api.approveRequest(request._id, remarks[request._id]);
      } else {
        await api.rejectRequest(request._id, remarks[request._id]);
      }
      setSuccess(action === 'approve' ? 'Request approved' : 'Request rejected');
      await onChanged();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div>
      <div className="toolbar">
        <label htmlFor="status-filter">Status</label>
        <select id="status-filter" value={filter} onChange={(event) => setFilter(event.target.value)}>
          {filters.map((value) => (
            <option key={value} value={value}>
              {value === 'ALL' ? 'All' : value}
            </option>
          ))}
        </select>
      </div>
      <Notice type="error">{error}</Notice>
      <Notice type="success">{success}</Notice>
      <RequestsTable
        admin
        requests={visible}
        remarks={remarks}
        onRemarksChange={(id, value) => setRemarks({ ...remarks, [id]: value })}
        onDecide={handleDecide}
        busyId={busyId}
      />
    </div>
  );
};

export default AdminRequests;
