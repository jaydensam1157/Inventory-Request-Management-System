import { useState } from 'react';
import { api } from '../api/client';
import { burstConfetti } from '../effects';
import { CheckIcon, ClockIcon, ListIcon, XIcon } from './Icons';
import Notice from './Notice';
import RequestsTable from './RequestsTable';
import SegmentedControl from './SegmentedControl';
import { useToast } from './Toast';

const AdminRequests = ({ requests, onChanged }) => {
  const toast = useToast();
  const [filter, setFilter] = useState('ALL');
  const [remarks, setRemarks] = useState({});
  const [busyId, setBusyId] = useState(null);
  const [flashId, setFlashId] = useState(null);
  const [error, setError] = useState('');

  const count = (status) => requests.filter((request) => request.status === status).length;

  const options = [
    { value: 'ALL', label: 'All', icon: <ListIcon size={15} />, count: requests.length },
    { value: 'PENDING', label: 'Pending', icon: <ClockIcon size={15} />, count: count('PENDING') },
    { value: 'APPROVED', label: 'Approved', icon: <CheckIcon size={15} />, count: count('APPROVED') },
    { value: 'REJECTED', label: 'Rejected', icon: <XIcon size={15} />, count: count('REJECTED') },
  ];

  const visible = filter === 'ALL' ? requests : requests.filter((request) => request.status === filter);

  const handleDecide = async (request, action, event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const point = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
    setError('');
    setBusyId(request._id);
    try {
      if (action === 'approve') {
        await api.approveRequest(request._id, remarks[request._id]);
        burstConfetti(point);
        toast.success('Request approved and stock updated');
      } else {
        await api.rejectRequest(request._id, remarks[request._id]);
        toast.info('Request rejected');
      }
      setFlashId(request._id);
      window.setTimeout(() => setFlashId(null), 1500);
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
        <SegmentedControl options={options} value={filter} onChange={setFilter} label="Filter requests by status" />
      </div>
      <Notice type="error">{error}</Notice>
      <RequestsTable
        key={filter}
        admin
        requests={visible}
        remarks={remarks}
        onRemarksChange={(id, value) => setRemarks({ ...remarks, [id]: value })}
        onDecide={handleDecide}
        busyId={busyId}
        flashId={flashId}
      />
    </div>
  );
};

export default AdminRequests;
