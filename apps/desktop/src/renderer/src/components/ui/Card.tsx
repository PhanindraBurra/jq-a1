import React from 'react';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  subtitle?: string;
  actions?: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({
  title,
  subtitle,
  actions,
  children,
  className = '',
  ...props
}) => {
  return (
    <div
      className={`bg-white rounded-lg border border-qbgray-border shadow-sm p-5 space-y-4 ${className}`}
      {...props}
    >
      {(title || actions) && (
        <div className="flex items-center justify-between border-b border-qbgray-border pb-3">
          <div>
            {title && <h3 className="text-sm font-bold text-navy-800">{title}</h3>}
            {subtitle && <p className="text-[11px] text-qbgray-muted mt-0.5">{subtitle}</p>}
          </div>
          {actions && <div className="flex items-center gap-2">{actions}</div>}
        </div>
      )}
      <div>{children}</div>
    </div>
  );
};
