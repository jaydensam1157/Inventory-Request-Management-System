import CountUp from './CountUp';

const daysUntilChristmas = () => {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  let target = new Date(now.getFullYear(), 11, 25);
  if (today > target) target = new Date(now.getFullYear() + 1, 11, 25);
  return Math.round((target - today) / 86400000);
};

const Countdown = () => {
  const days = daysUntilChristmas();
  return (
    <div className="countdown" title="Days until Christmas">
      <span className="countdown-tree">🎄</span>
      {days === 0 ? (
        <strong>Merry Christmas!</strong>
      ) : (
        <>
          <strong>
            <CountUp value={days} />
          </strong>
          <span>{days === 1 ? 'day' : 'days'} to Christmas</span>
        </>
      )}
    </div>
  );
};

export default Countdown;
