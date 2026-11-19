import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { CompanyProvider, useCompany } from './context/CompanyContext';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { Sidebar } from './components/common/Sidebar';
import { Header } from './components/common/Header';
import { LoginView } from './components/common/LoginView';
import { OverdueModal } from './components/common/OverdueModal';

import { ToastProvider } from './components/ui';

// Modular Workspace Views
import { DashboardView } from './modules/dashboard/DashboardView';
import { MastersView } from './modules/masters/MastersView';
import { PurchasesView } from './modules/purchases/PurchasesView';
import { ProductionView } from './modules/production/ProductionView';
import { SalesView } from './modules/sales/SalesView';
import { InventoryView } from './modules/inventory/InventoryView';
import { AccountingView } from './modules/accounting/AccountingView';
import { OutstandingView } from './modules/outstanding/OutstandingView';
import { ReportsView } from './modules/reports/ReportsView';
import { AdminView } from './modules/admin/AdminView';
import { VehicleView } from './modules/vehicles/VehicleView';

const MODULE_NAMES: Record<string, string> = {
  dashboard: 'Operational & Financial Dashboard',
  vehicles: 'Vehicle & Gate Operations',
  masters: 'Master Registers & UOM Catalog',
  purchases: 'Purchases & Weighbridge Inward',
  production: 'Crushing Plant Production & Yield',
  sales: 'Sales Invoicing & Outward Dispatch',
  inventory: 'Stockpile Balances & Yard Inventory',
  accounts: 'Bank & Double-Entry Vouchers',
  outstanding: 'Receivables & Payables Ageing',
  reports: 'GST Statutory Registers & Financial Statements',
  admin: 'System Administration & Security Controls'
};

const MainShell: React.FC = () => {
  const { user, logout } = useAuth();
  const { company, activeFY } = useCompany();

  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [showOverdueModal, setShowOverdueModal] = useState(false);

  // If unauthenticated, show secure enterprise login
  if (!user) {
    return <LoginView />;
  }

  const renderActiveModule = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardView onNavigateTab={setActiveTab} />;
      case 'vehicles':
        return <VehicleView />;
      case 'masters':
        return <MastersView />;
      case 'purchases':
        return <PurchasesView />;
      case 'production':
        return <ProductionView />;
      case 'sales':
        return <SalesView />;
      case 'inventory':
        return <InventoryView />;
      case 'accounts':
        return <AccountingView />;
      case 'outstanding':
        return <OutstandingView />;
      case 'reports':
        return <ReportsView />;
      case 'admin':
        return <AdminView />;
      default:
        return <DashboardView onNavigateTab={setActiveTab} />;
    }
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-qbgray-bg text-gray-900 font-sans antialiased">
      {/* Collapsible Enterprise Sidebar */}
      <Sidebar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        user={user}
        onLogout={logout}
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header */}
        <Header
          companyName={company?.name || 'Jetty Satyanarayana & Others'}
          financialYearCode={activeFY?.code || '2026-27'}
          isPeriodLocked={activeFY?.isLocked || false}
          activeModuleName={MODULE_NAMES[activeTab] || 'QuarryBooks'}
          overdueCount={1}
          onOpenOverdueModal={() => setShowOverdueModal(true)}
        />

        {/* Dynamic Module Body */}
        <main className="flex-1 overflow-y-auto p-6 bg-qbgray-bg">
          <div className="max-w-7xl mx-auto">
            <ErrorBoundary key={activeTab} fallbackTitle={`${MODULE_NAMES[activeTab] || 'Workspace'} View Error`}>
              {renderActiveModule()}
            </ErrorBoundary>
          </div>
        </main>
      </div>

      {/* Overdue Alert Modal */}
      <OverdueModal
        isOpen={showOverdueModal}
        onClose={() => setShowOverdueModal(false)}
        onNavigateToOutstanding={() => setActiveTab('outstanding')}
        overdueAmount={642000}
      />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <CompanyProvider>
          <ToastProvider>
            <MainShell />
          </ToastProvider>
        </CompanyProvider>
      </AuthProvider>
    </ErrorBoundary>
  );
};

export default App;
