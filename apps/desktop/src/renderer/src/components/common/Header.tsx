import React from 'react';
import { Lock, Unlock, AlertCircle, Clock, Calendar } from 'lucide-react';
import { ConnectionIndicator } from './ConnectionIndicator';

export interface HeaderProps {
  companyName?: string;
  financialYearCode?: string;
  isPeriodLocked?: boolean;
  activeModuleName: string;
  overdueCount?: number;
  onOpenOverdueModal?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  companyName = 'Jetty Satyanarayana & Others',
  financialYearCode = '2026-27',
  isPeriodLocked = false,
  activeModuleName,
  overdueCount = 0,
  onOpenOverdueModal
}) => {
  return (
    <header className="h-14 bg-white border-b border-qbgray-border px-6 flex items-center justify-between select-none shrink-0 shadow-sm z-10">
      {/* Left: Breadcrumbs & Module Title */}
      <div className="flex items-center gap-3">
        <div>
          <div className="flex items-center gap-1.5 text-[11px] text-qbgray-muted font-medium">
            <span className="font-semibold text-charcoal-800">{companyName}</span>
            <span>•</span>
            <span className="text-gray-500">Official Accounting & Inventory (App A)</span>
          </div>
          <h2 className="text-sm font-bold text-charcoal-900 tracking-tight leading-tight">
            {activeModuleName}
          </h2>
        </div>
      </div>

      {/* Right: Badges, Connectivity & Actions */}
      <div className="flex items-center gap-3.5">
        {/* Date Display */}
        <div className="hidden lg:flex items-center gap-1.5 text-xs text-gray-500 font-medium">
          <Calendar className="w-3.5 h-3.5 text-gray-400" />
          <span>
            {new Date().toLocaleDateString('en-IN', {
              weekday: 'short',
              day: 'numeric',
              month: 'short',
              year: 'numeric'
            })}
          </span>
        </div>

        {/* Financial Year Badge with Period Lock */}
        <div
          className={`flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-semibold border ${isPeriodLocked
              ? 'bg-red-50 text-red-800 border-red-200'
              : 'bg-amber-50/80 text-charcoal-900 border-gold/40'
            }`}
          title={isPeriodLocked ? 'Financial Period Locked: Retrospective edits prohibited' : 'Financial Period Active: Transactions allowed'}
        >
          {isPeriodLocked ? (
            <Lock className="w-3.5 h-3.5 text-red-600 shrink-0" />
          ) : (
            <Unlock className="w-3.5 h-3.5 text-gold-dark shrink-0" />
          )}
          <span className="font-mono font-bold">FY {financialYearCode}</span>
          <span className="text-[10px] font-normal opacity-80">
            {isPeriodLocked ? '(Locked)' : '(Open)'}
          </span>
        </div>

        {/* Overdue Debtors Alert Button */}
        {overdueCount > 0 && (
          <button
            onClick={onOpenOverdueModal}
            className="flex items-center gap-1.5 px-2.5 py-1 bg-amber-50 text-amber-900 border border-amber-300 hover:bg-amber-100 rounded text-xs font-semibold transition"
            title="Overdue customer receivables requiring attention"
          >
            <AlertCircle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
            <span>Overdue Debts</span>
            <span className="px-1.5 py-0.2 bg-amber-600 text-white rounded-full text-[10px] font-bold">
              {overdueCount}
            </span>
          </button>
        )}

        {/* Active LAN Server Connection Indicator */}
        <ConnectionIndicator />
      </div>
    </header>
  );
};
export default Header;
