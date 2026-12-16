const palette = ['#ef4444', '#22c55e', '#facc15', '#38bdf8', '#fb923c'];

const Lights = ({ count = 36 }) => (
  <div className="lights" aria-hidden="true">
    {Array.from({ length: count }, (_, index) => (
      <span
        key={index}
        className="bulb"
        style={{
          '--c': palette[index % palette.length],
          '--d': `${(index % 7) * 0.23}s`,
          '--s': Math.round(Math.sin((Math.PI * index) / (count - 1)) * 9),
        }}
      />
    ))}
  </div>
);

export default Lights;
