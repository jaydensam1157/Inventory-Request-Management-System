const StatusBadge = ({ status }) => (
  <span className={`badge badge-${String(status).toLowerCase()}`}>{status}</span>
);

export default StatusBadge;
