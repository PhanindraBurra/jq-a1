import React from 'react';

export interface KpiCardProps {
  title?: string;
  label?: string;
  value: string | number;
  subtitle?: string;
  subtext?: string;
  icon?: React.ReactNode;
  variant?: 'gold' | 'default' | 'success' | 'warning' | 'danger' | 'info' | 'blue' | 'amber';
  trend?: string;
  isPositiveTrend?: boolean;
  className?: string;
}

export const KpiCard: React.FC<KpiCardProps> = ({
  title,
  label,
  value,
  subtitle,
  subtext,
  icon,
  variant = 'gold',
  trend,
  isPositiveTrend = true,
  className = ''
}) => {
  const displayTitle = title || label || '';
  const displaySubtitle = subtitle || subtext || '';

  // Compact enterprise card styling with top accent indicator matching reference
  const accentBorderStyles = {
    gold: 'border-t-2 border-t-gold',
    blue: 'border-t-2 border-t-gold',
    amber: 'border-t-2 border-t-amber-500',
    default: 'border-t-2 border-t-charcoal-700',
    success: 'border-t-2 border-t-emerald-600',
    warning: 'border-t-2 border-t-amber-500',
    danger: 'border-t-2 border-t-red-600',
    info: 'border-t-2 border-t-gold'
  };

  const iconBgStyles = {
    gold: 'bg-amber-50 text-gold-dark',
    blue: 'bg-amber-50 text-gold-dark',
    amber: 'bg-amber-50 text-amber-700',
    default: 'bg-gray-100 text-charcoal-800',
    success: 'bg-emerald-50 text-emerald-700',
    warning: 'bg-amber-50 text-amber-700',
    danger: 'bg-red-50 text-red-700',
    info: 'bg-amber-50 text-gold-dark'
  };

  return (
    <div
      className={`p-3.5 rounded-lg border border-qbgray-border bg-white shadow-sm flex flex-col justify-between transition hover:shadow-md ${accentBorderStyles[variant]} ${className}`}
    >
      <div className="flex items-center justify-between text-xs text-qbgray-muted font-medium">
        <span className="truncate uppercase tracking-wider text-[11px] font-semibold text-gray-500">
          {displayTitle}
        </span>
        {icon && (
          <div className={`p-1.5 rounded-md ${iconBgStyles[variant]} shrink-0`}>
            {icon}
          </div>
        )}
      </div>

      <div className="mt-2">
        <div className="text-xl font-bold font-tabular text-charcoal-900 tracking-tight">
          {value}
        </div>
        
        <div className="flex items-center justify-between mt-1 text-[11px]">
          {displaySubtitle && (
            <p className="text-qbgray-muted truncate">{displaySubtitle}</p>
          )}
          {trend && (
            <span
              className={`font-semibold font-tabular shrink-0 ml-1 ${
                isPositiveTrend ? 'text-emerald-700' : 'text-red-600'
              }`}
            >
              {trend}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
export default KpiCard;
