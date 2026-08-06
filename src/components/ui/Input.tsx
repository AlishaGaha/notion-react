import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  icon?: string;
  error?: string;
}

export const Input: React.FC<InputProps> = ({
  label,
  icon,
  error,
  className = '',
  ...props
}) => {
  return (
    <div className="flex flex-col gap-1 w-full">
      {label && (
        <label className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider">
          {label}
        </label>
      )}
      <div className="relative flex items-center w-full">
        {icon && (
          <span className="material-symbols-outlined absolute left-2.5 text-[18px] text-on-surface-variant pointer-events-none">
            {icon}
          </span>
        )}
        <input
          className={`w-full py-1.5 ${icon ? 'pl-9' : 'px-3'} pr-3 text-sm bg-surface border border-outline-variant/50 rounded focus:border-primary focus:ring-0 focus:outline-none transition-colors placeholder:text-on-surface-variant/60 text-on-surface ${error ? 'border-error' : ''} ${className}`}
          {...props}
        />
      </div>
      {error && (
        <span className="text-xs text-error font-medium">{error}</span>
      )}
    </div>
  );
};
