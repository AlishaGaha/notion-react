import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  icon?: string;
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  icon,
  children,
  className = '',
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-label-md transition-all rounded select-none cursor-pointer active:scale-95 disabled:opacity-50 disabled:pointer-events-none';
  
  const variants = {
    primary: 'bg-primary text-on-primary hover:bg-surface-tint shadow-xs',
    secondary: 'bg-surface-container-low text-on-surface border border-outline-variant hover:bg-surface-container-high',
    outline: 'border border-outline-variant/50 text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface',
    ghost: 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low',
    danger: 'bg-error-container text-on-error-container hover:bg-error/20'
  };

  const sizes = {
    sm: 'px-2.5 py-1 text-xs gap-1.5',
    md: 'px-3 py-1.5 text-sm gap-2',
    lg: 'px-4 py-2 text-base gap-2'
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {icon && (
        <span className="material-symbols-outlined text-[18px]">
          {icon}
        </span>
      )}
      <span>{children}</span>
    </button>
  );
};
