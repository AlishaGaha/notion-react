import React from 'react';

interface AvatarProps {
  src?: string;
  name?: string;
  initials?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  className?: string;
}

export const Avatar: React.FC<AvatarProps> = ({
  src,
  name,
  initials,
  size = 'sm',
  className = ''
}) => {
  const sizeClasses = {
    xs: 'w-5 h-5 text-[10px]',
    sm: 'w-6 h-6 text-xs',
    md: 'w-8 h-8 text-sm',
    lg: 'w-10 h-10 text-base'
  };

  const getInitials = (n?: string) => {
    if (initials) return initials;
    if (!n) return 'U';
    const parts = n.split(' ');
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return n.slice(0, 2).toUpperCase();
  };

  if (src) {
    return (
      <img
        src={src}
        alt={name || 'User Avatar'}
        className={`${sizeClasses[size]} rounded-full object-cover shrink-0 border border-outline-variant/30 ${className}`}
      />
    );
  }

  return (
    <div className={`${sizeClasses[size]} rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary shrink-0 border border-primary/20 ${className}`}>
      {getInitials(name)}
    </div>
  );
};
