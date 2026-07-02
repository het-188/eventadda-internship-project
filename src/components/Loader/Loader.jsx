import './Loader.css';

export function Spinner({ size = 24 }) {
  return <div className="spinner" style={{ width: size, height: size }} />;
}

export function SkeletonLoader({ width, height = 16, radius = 4, className = '' }) {
  return (
    <div
      className={`skeleton ${className}`}
      style={{ width: width || '100%', height, borderRadius: radius }}
    />
  );
}

export function EventCardSkeleton() {
  return (
    <div className="skeleton-card">
      <SkeletonLoader height={200} radius={12} />
      <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 8 }}>
        <SkeletonLoader width={80} height={20} radius={10} />
        <SkeletonLoader height={22} />
        <SkeletonLoader width="60%" height={16} />
        <SkeletonLoader width="40%" height={16} />
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8 }}>
          <SkeletonLoader width={60} height={20} />
          <SkeletonLoader width={100} height={36} radius={10} />
        </div>
      </div>
    </div>
  );
}

export function PageLoader() {
  return (
    <div className="page-loader">
      <Spinner size={32} />
    </div>
  );
}
