export const Skeleton = ({ width = '100%', height = 16, radius = '8px' }) => (
  <span className="skeleton" style={{ width, height, borderRadius: radius }} />
);

export const DashboardSkeleton = ({ stats = 3 }) => (
  <div className="page">
    <div className="card skeleton-hero">
      <Skeleton width="240px" height={30} />
      <Skeleton width="340px" height={16} />
    </div>
    <div className="stats">
      {Array.from({ length: stats }, (_, index) => (
        <div className="card stat-card" key={index} style={{ '--i': index }}>
          <Skeleton width={52} height={52} radius="16px" />
          <div className="skeleton-stack">
            <Skeleton width="60px" height={26} />
            <Skeleton width="110px" height={14} />
          </div>
        </div>
      ))}
    </div>
    <div className="card" style={{ '--i': stats }}>
      <div className="skeleton-stack">
        <Skeleton width="200px" height={22} />
        {[0, 1, 2, 3].map((row) => (
          <Skeleton key={row} height={46} radius="12px" />
        ))}
      </div>
    </div>
  </div>
);
