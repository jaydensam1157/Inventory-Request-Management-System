import { useEffect, useState } from 'react';

const StockBar = ({ value, max }) => {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  const ratio = max > 0 ? Math.min(value / max, 1) : 0;
  let level = 'high';
  if (value === 0) level = 'out';
  else if (ratio <= 0.25) level = 'low';
  else if (ratio <= 0.6) level = 'mid';

  const width = value > 0 ? Math.max(ratio * 100, 6) : 0;

  return (
    <div className={`stock-bar stock-${level}`} role="presentation">
      <span style={{ width: ready ? `${width}%` : '0%' }} />
    </div>
  );
};

export default StockBar;
