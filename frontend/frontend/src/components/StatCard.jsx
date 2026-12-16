import CountUp from './CountUp';

const StatCard = ({ icon, label, value, tone = 'primary', index = 0 }) => (
  <div className={`card stat-card tilt tone-${tone}`} style={{ '--i': index }}>
    <div className="stat-icon">{icon}</div>
    <div className="stat-body">
      <span className="stat-value">
        <CountUp value={value} />
      </span>
      <span className="stat-label">{label}</span>
    </div>
  </div>
);

export default StatCard;
