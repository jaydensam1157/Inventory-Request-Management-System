const SegmentedControl = ({ options, value, onChange, label }) => {
  const index = Math.max(
    options.findIndex((option) => option.value === value),
    0
  );

  return (
    <div className="segmented" role="tablist" aria-label={label} style={{ '--count': options.length, '--index': index }}>
      <span className="segmented-thumb" />
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          role="tab"
          aria-selected={option.value === value}
          className={option.value === value ? 'active' : ''}
          onClick={() => onChange(option.value)}
        >
          {option.icon}
          <span>{option.label}</span>
          {option.count !== undefined && <span className="segmented-count">{option.count}</span>}
        </button>
      ))}
    </div>
  );
};

export default SegmentedControl;
