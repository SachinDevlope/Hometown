import clsx from 'clsx';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
}

export default function Input({
  label,
  error,
  icon,
  className,
  ...props
}: InputProps) {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-primary-900 mb-2">
          {label}
        </label>
      )}
      <div className="relative">
        {icon && <div className="absolute left-3 top-3 text-primary-600">{icon}</div>}
        <input
          className={clsx(
            'w-full px-4 py-2 rounded-lg border-2 border-primary-200',
            'bg-white text-primary-900 placeholder-primary-400',
            'focus:outline-none focus:border-primary-600 transition-colors',
            icon && 'pl-10',
            error && 'border-red-500',
            className,
          )}
          {...props}
        />
      </div>
      {error && (
        <p className="mt-1 text-sm text-red-600">{error}</p>
      )}
    </div>
  );
}
