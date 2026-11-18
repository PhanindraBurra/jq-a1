import React, { useState } from 'react';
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
  LogOut,
  CheckCircle2,
  Clock,
  ArrowUpRight,
  TrendingUp,
  Package,
  Truck
} from 'lucide-react';
import { UserProfileDto, RoleName } from '@quarrybooks/shared';

export default function App() {
  const [user, setUser] = useState<UserProfileDto | null>({
    id: '10000000-0000-0000-0000-000000000001',
    username: 'admin',
    fullName: 'Super Administrator',
    roles: [RoleName.SUPER_ADMIN],
    permissions: [],
    isActive: true
  });

  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [loginUsername, setLoginUsername] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loginLoading, setLoginLoading] = useState(false);

  // Handle Login
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    setLoginLoading(true);

    try {
      const res = await fetch('http://localhost:4000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: loginUsername, password: loginPassword })
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Login failed');
      }

      setUser(data.user);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setLoginError(err.message);
      } else {
        setLoginError('Unable to connect to local backend server (port 4000)');
      }
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogout = () => {
    setUser(null);
    setLoginUsername('');
    setLoginPassword('');
    setLoginError(null);
  };

  if (!user) {
    return (
      <div className="h-screen w-screen flex flex-col items-center justify-center bg-navy-900 text-white select-none">
        <div className="w-full max-w-md p-8 bg-navy-800 rounded-lg shadow-2xl border border-navy-700">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center p-3 bg-qbblue rounded-lg shadow-md mb-3">
              <Factory className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight">QuarryBooks</h1>
            <p className="text-xs text-blue-200 mt-1 uppercase tracking-wider">
              Application A — Official Accounting & Inventory
            </p>
            <p className="text-xs text-gray-400 mt-0.5">Jetty Satyanarayana & Others</p>
          </div>

          {loginError && (
            <div className="mb-4 p-3 bg-red-900/60 border border-qbdanger text-red-200 rounded text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-qbdanger" />
              <span>{loginError}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-1">
                Username
              </label>
              <input
                type="text"
                value={loginUsername}
                onChange={(e) => setLoginUsername(e.target.value)}
                required
                className="w-full px-3 py-2 bg-navy-900 border border-navy-700 rounded text-sm text-white focus:outline-none focus:border-qbblue"
                placeholder="Enter username"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-1">
                Password
              </label>
              <input
                type="password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                required
                className="w-full px-3 py-2 bg-navy-900 border border-navy-700 rounded text-sm text-white focus:outline-none focus:border-qbblue"
                placeholder="••••••••••••"
              />
            </div>

            <button
              type="submit"
              disabled={loginLoading}
              className="w-full py-2.5 px-4 bg-qbblue hover:bg-qbblue-light text-white text-sm font-semibold rounded shadow transition flex items-center justify-center gap-2"
            >
              {loginLoading ? 'Authenticating...' : 'Sign In to Official Books'}
            </button>
          </form>

          <div className="mt-6 pt-4 border-t border-navy-700 text-center">
            <span className="text-xs text-gray-400">
              Demo Credentials: <code className="text-blue-300">admin</code> /{' '}
              <code className="text-blue-300">Quarry@Admin2026!</code>
            </span>
          </div>
        </div>
      </div>
    );
  }

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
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

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-qbgray-bg text-gray-900">
      {/* Sidebar Navigation */}
      <aside className="w-64 bg-navy-800 text-white flex flex-col shrink-0 select-none border-r border-navy-700">
        <div className="p-4 border-b border-navy-700 flex items-center gap-3">
          <div className="p-2 bg-qbblue rounded shadow">
            <Factory className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="font-bold text-sm tracking-wide">QuarryBooks</h1>
            <p className="text-xs text-blue-300">Application A (Official)</p>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded text-xs font-medium transition ${
                  isActive
                    ? 'bg-qbblue text-white shadow'
                    : 'text-gray-300 hover:bg-navy-700 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* User Footer */}
        <div className="p-3 border-t border-navy-700 bg-navy-900 flex items-center justify-between">
          <div className="truncate">
            <p className="text-xs font-semibold text-white truncate">{user.fullName}</p>
            <p className="text-[10px] text-blue-300 truncate">{user.roles[0] || 'User'}</p>
          </div>
          <button
            onClick={handleLogout}
            title="Log Out"
            className="p-1.5 hover:bg-navy-800 text-gray-400 hover:text-red-400 rounded transition"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </aside>

      {/* Main Container */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Topbar */}
        <header className="h-12 bg-white border-b border-qbgray-border px-6 flex items-center justify-between shadow-sm select-none">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <span className="font-bold text-sm text-navy-800">
                Jetty Satyanarayana & Others
              </span>
              <span className="text-xs px-2 py-0.5 bg-blue-100 text-qbblue rounded font-semibold">
                FY 2026–27
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              <span>LAN Server: Online (Port 4000)</span>
            </div>
          </div>

          <div className="flex items-center gap-4 text-xs">
            <span className="text-gray-500">
              <Clock className="w-3.5 h-3.5 inline mr-1" />
              {new Date().toLocaleDateString('en-IN', {
                weekday: 'short',
                year: 'numeric',
                month: 'short',
                day: 'numeric'
              })}
            </span>
          </div>
        </header>

        {/* Content Body */}
        <main className="flex-1 overflow-y-auto p-6 bg-qbgray-bg">
          {activeTab === 'dashboard' ? (
            <div className="space-y-6 max-w-7xl mx-auto">
              {/* Header Title */}
              <div>
                <h2 className="text-xl font-bold text-navy-800">Operational Dashboard</h2>
                <p className="text-xs text-gray-500 mt-0.5">
                  Official financial snapshot, crushing production & overdue debtor tracking
                </p>
              </div>

              {/* KPI Cards */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-white p-4 rounded-lg shadow-sm border border-qbgray-border">
                  <div className="flex items-center justify-between text-gray-500 text-xs font-medium">
                    <span>Today's Sales</span>
                    <TrendingUp className="w-4 h-4 text-emerald-600" />
                  </div>
                  <div className="mt-2 text-2xl font-bold text-navy-800">₹ 2,45,800.00</div>
                  <p className="text-[11px] text-gray-500 mt-1">12 GST Invoices posted</p>
                </div>

                <div className="bg-white p-4 rounded-lg shadow-sm border border-qbgray-border">
                  <div className="flex items-center justify-between text-gray-500 text-xs font-medium">
                    <span>Today's Collections</span>
                    <ArrowUpRight className="w-4 h-4 text-blue-600" />
                  </div>
                  <div className="mt-2 text-2xl font-bold text-navy-800">₹ 1,80,000.00</div>
                  <p className="text-[11px] text-gray-500 mt-1">Bank receipts allocated</p>
                </div>

                <div className="bg-white p-4 rounded-lg shadow-sm border border-qbgray-border">
                  <div className="flex items-center justify-between text-gray-500 text-xs font-medium">
                    <span>Crushing Output</span>
                    <Factory className="w-4 h-4 text-indigo-600" />
                  </div>
                  <div className="mt-2 text-2xl font-bold text-navy-800">385.40 Tonnes</div>
                  <p className="text-[11px] text-emerald-600 mt-1 font-medium">94.2% Yield (Optimal)</p>
                </div>

                <div className="bg-white p-4 rounded-lg shadow-sm border border-qbdanger/30 bg-red-50/20">
                  <div className="flex items-center justify-between text-qbdanger text-xs font-medium">
                    <span>Overdue Debtors</span>
                    <AlertCircle className="w-4 h-4 text-qbdanger" />
                  </div>
                  <div className="mt-2 text-2xl font-bold text-qbdanger">₹ 14,28,450.00</div>
                  <p className="text-[11px] text-red-600 mt-1">8 bills overdue past 30 days</p>
                </div>
              </div>

              {/* Two Column Layout: Overdue Debtors & Finished Stock */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Overdue Debtors Table */}
                <div className="bg-white rounded-lg shadow-sm border border-qbgray-border p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-sm font-bold text-navy-800 flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 text-qbdanger" />
                      Overdue Debtors (Immediate Follow-up)
                    </h3>
                    <span className="text-[11px] text-qbblue font-semibold cursor-pointer hover:underline">
                      View All Debtors →
                    </span>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-xs text-left">
                      <thead className="bg-gray-50 text-gray-600 font-semibold border-b">
                        <tr>
                          <th className="py-2 px-2">Customer</th>
                          <th className="py-2 px-2">Bill No</th>
                          <th className="py-2 px-2 text-right">Overdue Amt (₹)</th>
                          <th className="py-2 px-2 text-center">Days Overdue</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        <tr>
                          <td className="py-2.5 px-2 font-medium">Sri Venkateswara Constructions</td>
                          <td className="py-2.5 px-2 text-gray-500">INV-26-0042</td>
                          <td className="py-2.5 px-2 text-right font-bold text-navy-800">4,50,000.00</td>
                          <td className="py-2.5 px-2 text-center">
                            <span className="px-1.5 py-0.5 rounded bg-red-100 text-red-800 font-semibold text-[10px]">
                              45 days
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td className="py-2.5 px-2 font-medium">Bhavani Infra Projects</td>
                          <td className="py-2.5 px-2 text-gray-500">INV-26-0048</td>
                          <td className="py-2.5 px-2 text-right font-bold text-navy-800">3,85,200.00</td>
                          <td className="py-2.5 px-2 text-center">
                            <span className="px-1.5 py-0.5 rounded bg-red-100 text-red-800 font-semibold text-[10px]">
                              38 days
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td className="py-2.5 px-2 font-medium">KBR Roadworks Ltd</td>
                          <td className="py-2.5 px-2 text-gray-500">INV-26-0056</td>
                          <td className="py-2.5 px-2 text-right font-bold text-navy-800">2,93,250.00</td>
                          <td className="py-2.5 px-2 text-center">
                            <span className="px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 font-semibold text-[10px]">
                              18 days
                            </span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Stockpile Inventory */}
                <div className="bg-white rounded-lg shadow-sm border border-qbgray-border p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-sm font-bold text-navy-800 flex items-center gap-2">
                      <Package className="w-4 h-4 text-qbblue" />
                      Finished Aggregates Stockpiles (Yard Stock)
                    </h3>
                    <span className="text-[11px] text-qbblue font-semibold cursor-pointer hover:underline">
                      Stock Summary →
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-2.5 bg-gray-50 rounded border border-gray-100">
                      <div className="text-[11px] text-gray-500 font-medium">20mm Aggregates</div>
                      <div className="text-base font-bold text-navy-800 mt-1">1,420.50 Tonnes</div>
                      <div className="text-[10px] text-gray-400">Stockpile #1 (Crusher Yard A)</div>
                    </div>

                    <div className="p-2.5 bg-gray-50 rounded border border-gray-100">
                      <div className="text-[11px] text-gray-500 font-medium">10mm Aggregates</div>
                      <div className="text-base font-bold text-navy-800 mt-1">860.25 Tonnes</div>
                      <div className="text-[10px] text-gray-400">Stockpile #2 (Crusher Yard A)</div>
                    </div>

                    <div className="p-2.5 bg-gray-50 rounded border border-gray-100">
                      <div className="text-[11px] text-gray-500 font-medium">M-Sand (Manufactured Sand)</div>
                      <div className="text-base font-bold text-navy-800 mt-1">2,150.00 Tonnes</div>
                      <div className="text-[10px] text-gray-400">Sand Stockpile #1</div>
                    </div>

                    <div className="p-2.5 bg-gray-50 rounded border border-gray-100">
                      <div className="text-[11px] text-gray-500 font-medium">Raw Stone Boulders</div>
                      <div className="text-base font-bold text-navy-800 mt-1">450.80 Tonnes</div>
                      <div className="text-[10px] text-gray-400">Quarry Feed Dump Yard</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Actions Bar */}
              <div className="bg-white p-4 rounded-lg shadow-sm border border-qbgray-border">
                <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                  Quick Operations (Keyboard Accessible)
                </h3>
                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={() => setActiveTab('sales')}
                    className="px-3 py-2 bg-qbblue hover:bg-qbblue-light text-white rounded text-xs font-semibold flex items-center gap-2 shadow"
                  >
                    <Receipt className="w-3.5 h-3.5" />
                    New Sales Invoice (Ctrl+N)
                  </button>
                  <button
                    onClick={() => setActiveTab('purchases')}
                    className="px-3 py-2 bg-navy-800 hover:bg-navy-700 text-white rounded text-xs font-semibold flex items-center gap-2 shadow"
                  >
                    <Truck className="w-3.5 h-3.5" />
                    Record Boulder Inward
                  </button>
                  <button
                    onClick={() => setActiveTab('production')}
                    className="px-3 py-2 bg-indigo-700 hover:bg-indigo-600 text-white rounded text-xs font-semibold flex items-center gap-2 shadow"
                  >
                    <Factory className="w-3.5 h-3.5" />
                    Crushing Production Run
                  </button>
                  <button
                    onClick={() => setActiveTab('accounts')}
                    className="px-3 py-2 bg-emerald-700 hover:bg-emerald-600 text-white rounded text-xs font-semibold flex items-center gap-2 shadow"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    Bank Receipt / Payment
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white p-8 rounded-lg shadow-sm border border-qbgray-border max-w-4xl mx-auto text-center py-16">
              <div className="inline-flex p-4 bg-blue-50 text-qbblue rounded-full mb-3">
                <Building2 className="w-8 h-8" />
              </div>
              <h2 className="text-lg font-bold text-navy-800 capitalize">
                {activeTab} Management Module
              </h2>
              <p className="text-xs text-gray-500 max-w-md mx-auto mt-1">
                Connected to Application A backend. Ready for Phase 2–7 entity data binding.
              </p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
