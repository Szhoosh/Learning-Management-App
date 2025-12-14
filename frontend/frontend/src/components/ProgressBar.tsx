interface ProgressBarProps {
  progress: number; // 0-100
  showLabel?: boolean;
  size?: 'sm' | 'md' | 'lg';
  color?: 'indigo' | 'green' | 'blue' | 'yellow';
  className?: string;
}

export function ProgressBar({
  progress,
  showLabel = false,
  size = 'md',
  color = 'indigo',
  className = '',
}: ProgressBarProps) {
  const sizeStyles = {
    sm: 'h-1.5',
    md: 'h-2.5',
    lg: 'h-3',
  };

  const colorStyles = {
    indigo: 'bg-indigo-600',
    green: 'bg-green-600',
    blue: 'bg-blue-600',
    yellow: 'bg-yellow-600',
  };

  return (
    <div className={className}>
      <div className={`w-full bg-gray-200 rounded-full ${sizeStyles[size]} overflow-hidden`}>
        <div
          className={`${colorStyles[color]} ${sizeStyles[size]} rounded-full transition-all duration-300`}
          style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
        />
      </div>
      {showLabel && (
        <span className="text-gray-600 mt-1 inline-block">
          {Math.round(progress)}% complete
        </span>
      )}
    </div>
  );
}
