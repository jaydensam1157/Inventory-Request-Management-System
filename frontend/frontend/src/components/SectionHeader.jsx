const SectionHeader = ({ icon, title, subtitle }) => (
  <div className="section-head">
    <span className="section-icon">{icon}</span>
    <div>
      <h2>{title}</h2>
      {subtitle && <p>{subtitle}</p>}
    </div>
  </div>
);

export default SectionHeader;
