import React from 'react';

interface BadgeProps {
  variant?: 'blue' | 'gray' | 'red' | 'orange' | 'green' | 'outline';
  children: React.ReactNode;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  variant = 'gray',
  children,
  className = ''
}) => {
  const variants = {
    blue: 'bg-secondary-fixed text-on-secondary-fixed',
    gray: 'bg-surface-container-highest text-on-surface dark:bg-surface-container-high',
    red: 'bg-error-container text-on-error-container',
    orange: 'bg-tertiary-fixed text-on-tertiary-fixed',
    green: 'bg-green-100 text-green-900 dark:bg-green-900/30 dark:text-green-300',
    outline: 'bg-surface-variant text-on-surface-variant border border-outline-variant/30'
  };

  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
};
