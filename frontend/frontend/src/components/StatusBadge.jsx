const StatusBadge = ({ status }) => (
  <span className={`status status-${String(status).toLowerCase()}`}>
    <i className="dot" />
    {status}
  </span>
);

export default StatusBadge;
