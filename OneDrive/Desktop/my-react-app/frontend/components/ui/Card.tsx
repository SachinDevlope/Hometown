import clsx from 'clsx';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hover?: boolean;
}

export default function Card({ hover = true, className, children, ...props }: CardProps) {
  return (
    <div
      className={clsx(
        'glass p-6 rounded-2xl',
        hover && 'hover-lift',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
