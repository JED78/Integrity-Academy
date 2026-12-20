export function ProgressBar({ value, label }: { value: number; label: string }) {
  const safe = Math.max(0, Math.min(100, Math.round(value)));

  return (
    <div>
      <div className="progress-meta">
        <span>{label}</span>
        <span>{safe}%</span>
      </div>
      <div className="progress" role="progressbar" aria-valuenow={safe} aria-valuemin={0} aria-valuemax={100} aria-label={label}>
        <div className="progress-bar" style={{ width: `${safe}%` }} />
      </div>
    </div>
  );
}