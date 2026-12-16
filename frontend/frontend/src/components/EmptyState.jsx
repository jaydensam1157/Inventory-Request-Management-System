const EmptyState = ({ icon, title, text }) => (
  <div className="empty-state">
    <div className="empty-icon">{icon}</div>
    <strong>{title}</strong>
    {text && <p>{text}</p>}
  </div>
);

export default EmptyState;
