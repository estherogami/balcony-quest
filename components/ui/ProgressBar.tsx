interface ProgressBarProps {
  value: number;
  label?: string;
}

export function ProgressBar({ value, label }: ProgressBarProps) {
  const clamped = Math.min(100, Math.max(0, value));

  return (
    <div className="progress-bar">
      {label && (
        <span data-testid="progress-label" className="progress-label">
          {label}
        </span>
      )}
      <div className="progress-track">
        <div
          data-testid="progress-fill"
          className="progress-fill"
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  );
}
