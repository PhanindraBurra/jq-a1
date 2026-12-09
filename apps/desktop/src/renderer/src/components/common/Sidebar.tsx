import React from 'react';
import {
  LayoutDashboard,
  Building2,
  ShoppingCart,
  Factory,
  Receipt,
  Boxes,
  BookOpen,
  AlertCircle,
  FileText,
  Shield,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Pickaxe,
  Truck
} from 'lucide-react';
import { UserProfileDto } from '@quarrybooks/shared';
import { QuarryBrandVisual } from './QuarryBrandVisual';

export interface NavItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'vehicles', label: 'Vehicle & Gate Operations', icon: Truck },
  { id: 'masters', label: 'Masters', icon: Building2 },
  { id: 'purchases', label: 'Purchases & Inward', icon: ShoppingCart },
  { id: 'production', label: 'Crushing Production', icon: Factory },
  { id: 'sales', label: 'Sales & Dispatch', icon: Receipt },
  { id: 'inventory', label: 'Inventory & Stock', icon: Boxes },
  { id: 'accounts', label: 'Bank & Vouchers', icon: BookOpen },
  { id: 'outstanding', label: 'Outstanding (Ageing)', icon: AlertCircle },
  { id: 'reports', label: 'GST & Reports', icon: FileText },
  { id: 'admin', label: 'Administration', icon: Shield }
];

export interface SidebarProps {
  activeTab: string;
  onSelectTab: (tabId: string) => void;
  user: UserProfileDto | null;
  onLogout: () => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
}

/**
 * QuarryBooks Application A — Premium Charcoal & Gold Seamless Sidebar
 *
 * Implements a unified enterprise sidebar layout where an authentic stone-crushing
 * quarry photograph is positioned cleanly at the bottom, directly above the Super Administrator
 * profile footer, in normal flex document flow.
 *
 * - Zero overlap between photograph and navigation items (Outstanding, Reports, Administration).
 * - Navigation list is independently scrollable (`flex-1 min-h-0 overflow-y-auto`).
 * - Quarry photograph height: 175px (within 160–190px range) with seamless charcoal-to-photo gradient.
 * - Administrator footer is fixed at the bottom (`shrink-0`).
 */
export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onSelectTab,
  user,
  onLogout,
  isCollapsed,
  onToggleCollapse
}) => {
  return (
    <aside
      className={`${
        isCollapsed ? 'w-16' : 'w-64'
      } relative h-full bg-[#191919] text-white flex flex-col shrink-0 select-none border-r border-[#2A2A2A] transition-all duration-200 z-20 shadow-xl overflow-hidden isolate`}
    >
      {/* Brand Header */}
      <div className="h-14 px-3.5 border-b border-[#2A2A2A] flex items-center justify-between bg-[#191919] relative z-10 shrink-0">
        <div className="flex items-center gap-2.5 overflow-hidden">
          <div className="p-2 bg-gold rounded-lg shadow-md shrink-0 flex items-center justify-center">
            <Pickaxe className="w-4 h-4 text-charcoal-950 stroke-[2.5]" />
          </div>
          {!isCollapsed && (
            <div className="truncate">
              <h1 className="font-extrabold text-sm tracking-wide text-white leading-tight font-sans">
                Quarry<span className="text-gold">Books</span>
              </h1>
              <p className="text-[10px] text-gray-400 font-medium uppercase tracking-wider">
                Official ERP • App A
              </p>
            </div>
          )}
        </div>
        <button
          onClick={onToggleCollapse}
          className="p-1 rounded text-gray-400 hover:text-white hover:bg-[#2A2A2A] transition duration-150 shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold/60"
          title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      {/* Navigation Links — Above Photograph Layer with Independent Scrolling */}
      <nav className="flex-1 min-h-0 overflow-y-auto py-2.5 px-2 space-y-0.5 relative z-10">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onSelectTab(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-md text-xs font-medium transition duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold/60 ${
                isActive
                  ? 'bg-[#282828] text-white font-semibold border-l-4 border-gold shadow-sm'
                  : 'text-gray-300 hover:bg-[#242424] hover:text-white border-l-4 border-transparent'
              } ${isCollapsed ? 'justify-center px-0 border-l-0' : ''}`}
              title={isCollapsed ? item.label : undefined}
            >
              <Icon
                className={`w-4 h-4 shrink-0 transition-colors duration-150 ${
                  isActive ? 'text-gold' : 'text-gray-400'
                }`}
              />
              {!isCollapsed && <span className="truncate">{item.label}</span>}
            </button>
          );
        })}
      </nav>

      {/* Seamless Decorative Quarry Photograph Layer — Docked Below Nav, Above Footer */}
      {!isCollapsed && <QuarryBrandVisual />}

      {/* Industrial Unit Identifier & User Footer */}
      <div className="p-3 border-t border-[#2A2A2A] bg-[#191919] flex items-center justify-between relative z-10 shrink-0">
        {!isCollapsed ? (
          <div className="flex items-center gap-2.5 truncate">
            <div className="w-7 h-7 rounded-full bg-charcoal-700 border border-gold/40 text-gold flex items-center justify-center text-xs font-bold shrink-0">
              {user?.fullName?.charAt(0) || 'U'}
            </div>
            <div className="truncate">
              <p className="text-xs font-semibold text-white truncate leading-tight">
                {user?.fullName || 'Operator'}
              </p>
              <p className="text-[10px] text-gray-400 font-mono truncate">
                {user?.roles[0] || 'User'}
              </p>
            </div>
          </div>
        ) : (
          <div className="w-7 h-7 mx-auto rounded-full bg-charcoal-700 text-gold flex items-center justify-center text-xs font-bold">
            {user?.fullName?.charAt(0) || 'U'}
          </div>
        )}

        {!isCollapsed && (
          <button
            onClick={onLogout}
            title="Log Out of Official Books"
            className="p-1.5 hover:bg-[#2E2E2E] text-gray-400 hover:text-red-400 rounded transition duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold/60"
          >
            <LogOut className="w-4 h-4" />
          </button>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;
