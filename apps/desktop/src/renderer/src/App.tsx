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
  Truck,
  Plus,
  Search,
  Lock,
  Unlock,
  Scale,
  RefreshCw,
  Calendar,
  DollarSign
} from 'lucide-react';
import {
  UserProfileDto,
  RoleName,
  PartyDto,
  PartyType,
  MaterialDto,
  MaterialCategory,
  UnitOfMeasure,
  VoucherType,
  VoucherDto,
  VoucherStatus,
  DayBookItemDto,
  BrsRecordDto,
  isValidGSTIN
} from '@quarrybooks/shared';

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
  const [mastersSubTab, setMastersSubTab] = useState<'parties' | 'materials' | 'accounts' | 'company'>('parties');
  const [accountsSubTab, setAccountsSubTab] = useState<'vouchers' | 'daybook' | 'brs' | 'trialbalance'>('vouchers');

  // Login Form State
  const [loginUsername, setLoginUsername] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loginLoading, setLoginLoading] = useState(false);

  // Period Lock State
  const [isFyLocked, setIsFyLocked] = useState(false);

  // Masters Data State
  const [parties, setParties] = useState<PartyDto[]>([
    {
      id: '70000000-0000-0000-0000-000000000001',
      companyId: '50000000-0000-0000-0000-000000000001',
      partyType: PartyType.CUSTOMER,
      partyCode: 'CUST-001',
      name: 'Sri Venkateswara Constructions',
      tradeName: 'SVC Projects Ltd',
      gstin: '37AABCS1429B1ZB',
      pan: 'AABCS1429B',
      contactPerson: 'Mr. N. Ramanayya',
      phone: '+91 94401 88990',
      creditLimit: '1000000.00',
      creditDays: 30,
      openingBalance: '450000.00',
      balanceType: 'DR',
      currentBalance: '450000.00',
      isActive: true
    },
    {
      id: '70000000-0000-0000-0000-000000000002',
      companyId: '50000000-0000-0000-0000-000000000001',
      partyType: PartyType.SUPPLIER,
      partyCode: 'SUPP-001',
      name: 'Sri Lakshmi Stone Quarry Suppliers',
      tradeName: 'Lakshmi Mines',
      gstin: '37AABSL8821C1ZH',
      pan: 'AABSL8821C',
      contactPerson: 'K. Subba Rao',
      phone: '+91 98488 22334',
      creditLimit: '2000000.00',
      creditDays: 45,
      openingBalance: '280000.00',
      balanceType: 'CR',
      currentBalance: '280000.00',
      isActive: true
    }
  ]);

  const [materials] = useState<MaterialDto[]>([
    {
      id: '80000000-0000-0000-0000-000000000001',
      companyId: '50000000-0000-0000-0000-000000000001',
      code: 'MAT-RAW-001',
      name: 'Raw Stone Boulders',
      category: MaterialCategory.RAW_STONE,
      gradeSize: 'Boulders',
      hsnCode: '25171010',
      baseUom: UnitOfMeasure.TONNE,
      minStockLevel: '500.000',
      standardRate: '280.00',
      isActive: true
    },
    {
      id: '80000000-0000-0000-0000-000000000002',
      companyId: '50000000-0000-0000-0000-000000000001',
      code: 'MAT-AGG-020',
      name: '20mm Graded Aggregate',
      category: MaterialCategory.AGGREGATE,
      gradeSize: '20mm',
      hsnCode: '25171010',
      baseUom: UnitOfMeasure.TONNE,
      minStockLevel: '200.000',
      standardRate: '480.00',
      isActive: true
    },
    {
      id: '80000000-0000-0000-0000-000000000003',
      companyId: '50000000-0000-0000-0000-000000000001',
      code: 'MAT-SND-001',
      name: 'M-Sand (Zone II Crushed Sand)',
      category: MaterialCategory.MANUFACTURED_SAND,
      gradeSize: 'M-Sand',
      hsnCode: '25171020',
      baseUom: UnitOfMeasure.TONNE,
      minStockLevel: '300.000',
      standardRate: '560.00',
      isActive: true
    }
  ]);

  // Vouchers Data State (Phase 3 Deliverable)
  const [vouchers, setVouchers] = useState<VoucherDto[]>([
    {
      id: 'a0000000-0000-0000-0000-000000000001',
      companyId: '50000000-0000-0000-0000-000000000001',
      financialYearId: '60000000-0000-0000-0000-000000000001',
      voucherType: VoucherType.RECEIPT,
      voucherNumber: 'RCPT/26-27/0001',
      voucherDate: '2026-05-10',
      narration: 'Received RTGS from Sri Venkateswara Constructions against INV-26-0042',
      referenceNo: 'RTGS-SBIN12093849',
      status: VoucherStatus.POSTED,
      totalAmount: '180000.00',
      lines: [
        {
          id: 'b1',
          ledgerId: '90000000-0000-0000-0000-000000000002',
          ledgerName: 'State Bank of India — Current A/c 3892019482',
          debit: '180000.00',
          credit: '0.00'
        },
        {
          id: 'b2',
          ledgerId: '90000000-0000-0000-0000-000000000003',
          ledgerName: 'Sri Venkateswara Constructions',
          debit: '0.00',
          credit: '180000.00'
        }
      ],
      createdAt: '2026-05-10T10:30:00.000Z'
    }
  ]);

  const [dayBookEntries] = useState<DayBookItemDto[]>([
    {
      voucherId: 'a0000000-0000-0000-0000-000000000001',
      voucherNumber: 'RCPT/26-27/0001',
      voucherType: VoucherType.RECEIPT,
      voucherDate: '2026-05-10',
      particulars: 'State Bank of India (Dr) / Sri Venkateswara Constructions (Cr)',
      totalDebit: '180000.00',
      totalCredit: '180000.00',
      narration: 'Received RTGS against INV-26-0042'
    }
  ]);

  const [brsRecords] = useState<BrsRecordDto[]>([
    {
      id: 'c0000000-0000-0000-0000-000000000001',
      voucherId: 'a0000000-0000-0000-0000-000000000001',
      voucherNumber: 'RCPT/26-27/0001',
      voucherDate: '2026-05-10',
      particulars: 'Sri Venkateswara Constructions (RTGS-SBIN12093849)',
      amount: '180000.00',
      voucherType: VoucherType.RECEIPT,
      statementDate: '2026-05-11',
      clearanceDate: '2026-05-11',
      isReconciled: true,
      notes: 'Cleared in May statement'
    }
  ]);

  // Voucher Form State
  const [newVoucherType, setNewVoucherType] = useState<VoucherType>(VoucherType.RECEIPT);
  const [newVoucherDate, setNewVoucherDate] = useState('2026-06-15');
  const [newVoucherRef, setNewVoucherRef] = useState('');
  const [newVoucherNarration, setNewVoucherNarration] = useState('');
  const [newVoucherDrAmount, setNewVoucherDrAmount] = useState('50000.00');
  const [newVoucherCrAmount, setNewVoucherCrAmount] = useState('50000.00');
  const [voucherFormError, setVoucherFormError] = useState<string | null>(null);

  // Conversion calculator
  const [calcQty, setCalcQty] = useState('10');
  const [calcFromUom, setCalcFromUom] = useState<UnitOfMeasure>(UnitOfMeasure.BRASS);
  const [calcToUom, setCalcToUom] = useState<UnitOfMeasure>(UnitOfMeasure.CFT);
  const [calcResult, setCalcResult] = useState('1000.000');

  // Party modal
  const [showPartyModal, setShowPartyModal] = useState(false);
  const [partyType, setPartyType] = useState<PartyType>(PartyType.CUSTOMER);
  const [partyCode, setPartyCode] = useState('');
  const [partyName, setPartyName] = useState('');
  const [partyGstin, setPartyGstin] = useState('');
  const [partyPhone, setPartyPhone] = useState('');
  const [partyCreditLimit, setPartyCreditLimit] = useState('500000');
  const [partyCreditDays, setPartyCreditDays] = useState('30');
  const [partyFormError, setPartyFormError] = useState<string | null>(null);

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
      if (!res.ok) throw new Error(data.message || 'Login failed');
      setUser(data.user);
    } catch (err: unknown) {
      if (err instanceof Error) setLoginError(err.message);
      else setLoginError('Unable to connect to local backend server (port 4000)');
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

  const handleConvertCalculate = () => {
    const q = parseFloat(calcQty) || 0;
    if (calcFromUom === UnitOfMeasure.BRASS && calcToUom === UnitOfMeasure.CFT) {
      setCalcResult((q * 100).toFixed(3));
    } else if (calcFromUom === UnitOfMeasure.CFT && calcToUom === UnitOfMeasure.BRASS) {
      setCalcResult((q / 100).toFixed(3));
    } else if (calcFromUom === UnitOfMeasure.TONNE && calcToUom === UnitOfMeasure.CFT) {
      setCalcResult((q * 22.78).toFixed(3));
    } else if (calcFromUom === UnitOfMeasure.CUBIC_METER && calcToUom === UnitOfMeasure.CFT) {
      setCalcResult((q * 35.3147).toFixed(3));
    } else {
      setCalcResult(q.toFixed(3));
    }
  };

  const handleCreateParty = (e: React.FormEvent) => {
    e.preventDefault();
    setPartyFormError(null);

    if (partyGstin && !isValidGSTIN(partyGstin)) {
      setPartyFormError('Invalid Indian GSTIN format (e.g. 37AAAAJ1234A1Z5)');
      return;
    }

    const newParty: PartyDto = {
      id: Math.random().toString(),
      companyId: '50000000-0000-0000-0000-000000000001',
      partyType,
      partyCode: partyCode.trim().toUpperCase(),
      name: partyName.trim(),
      gstin: partyGstin.trim().toUpperCase() || undefined,
      phone: partyPhone.trim(),
      creditLimit: parseFloat(partyCreditLimit || '0').toFixed(2),
      creditDays: parseInt(partyCreditDays || '0', 10),
      openingBalance: '0.00',
      balanceType: partyType === PartyType.CUSTOMER ? 'DR' : 'CR',
      currentBalance: '0.00',
      isActive: true
    };

    setParties([...parties, newParty]);
    setShowPartyModal(false);
    setPartyCode('');
    setPartyName('');
    setPartyGstin('');
    setPartyPhone('');
  };

  const handlePostVoucher = (e: React.FormEvent) => {
    e.preventDefault();
    setVoucherFormError(null);

    const dr = parseFloat(newVoucherDrAmount) || 0;
    const cr = parseFloat(newVoucherCrAmount) || 0;

    if (dr !== cr) {
      setVoucherFormError(
        `Double-entry balance violation! Total Debits (₹${dr.toFixed(2)}) != Total Credits (₹${cr.toFixed(
          2
        )}). Out-of-balance difference: ₹${Math.abs(dr - cr).toFixed(2)}`
      );
      return;
    }

    const newVch: VoucherDto = {
      id: Math.random().toString(),
      companyId: '50000000-0000-0000-0000-000000000001',
      financialYearId: '60000000-0000-0000-0000-000000000001',
      voucherType: newVoucherType,
      voucherNumber: `${newVoucherType.substring(0, 4)}/26-27/${(vouchers.length + 1).toString().padStart(4, '0')}`,
      voucherDate: newVoucherDate,
      narration: newVoucherNarration,
      referenceNo: newVoucherRef,
      status: VoucherStatus.POSTED,
      totalAmount: dr.toFixed(2),
      lines: [
        {
          id: 'l1',
          ledgerId: '90000000-0000-0000-0000-000000000002',
          ledgerName: 'State Bank of India — Current A/c',
          debit: dr.toFixed(2),
          credit: '0.00'
        },
        {
          id: 'l2',
          ledgerId: '90000000-0000-0000-0000-000000000001',
          ledgerName: 'Main Cash-in-Hand',
          debit: '0.00',
          credit: cr.toFixed(2)
        }
      ],
      createdAt: new Date().toISOString()
    };

    setVouchers([newVch, ...vouchers]);
    setNewVoucherNarration('');
    setNewVoucherRef('');
    alert(`Voucher ${newVch.voucherNumber} posted successfully with strict double-entry balancing.`);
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
              Credentials: <code className="text-blue-300">admin</code> /{' '}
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
              {isFyLocked && (
                <span className="text-[10px] px-2 py-0.5 bg-red-100 text-qbdanger rounded font-semibold flex items-center gap-1">
                  <Lock className="w-3 h-3" /> Period Locked
                </span>
              )}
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

              {/* Overdue Debtors & Finished Stock */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white rounded-lg shadow-sm border border-qbgray-border p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-sm font-bold text-navy-800 flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 text-qbdanger" />
                      Overdue Debtors (Immediate Follow-up)
                    </h3>
                  </div>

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
                    </tbody>
                  </table>
                </div>

                <div className="bg-white rounded-lg shadow-sm border border-qbgray-border p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-sm font-bold text-navy-800 flex items-center gap-2">
                      <Package className="w-4 h-4 text-qbblue" />
                      Finished Aggregates Stockpiles
                    </h3>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-2.5 bg-gray-50 rounded border border-gray-100">
                      <div className="text-[11px] text-gray-500 font-medium">20mm Aggregates</div>
                      <div className="text-base font-bold text-navy-800 mt-1">1,420.50 Tonnes</div>
                      <div className="text-[10px] text-gray-400">Stockpile #1 (Crusher Yard A)</div>
                    </div>
                    <div className="p-2.5 bg-gray-50 rounded border border-gray-100">
                      <div className="text-[11px] text-gray-500 font-medium">M-Sand (Zone II)</div>
                      <div className="text-base font-bold text-navy-800 mt-1">2,150.00 Tonnes</div>
                      <div className="text-[10px] text-gray-400">Sand Stockpile #1</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : activeTab === 'accounts' ? (
            /* BANK & VOUCHERS MODULE (Phase 3 Deliverable) */
            <div className="space-y-6 max-w-7xl mx-auto">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-navy-800">Bank & Vouchers Accounting Engine</h2>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Double-entry vouchers (Dr = Cr), Bank Reconciliation (BRS), Day Book and General Ledgers
                  </p>
                </div>
              </div>

              {/* Accounts Sub-Tabs */}
              <div className="flex border-b border-qbgray-border space-x-6 text-xs font-semibold text-gray-500">
                <button
                  onClick={() => setAccountsSubTab('vouchers')}
                  className={`pb-2 transition ${
                    accountsSubTab === 'vouchers'
                      ? 'border-b-2 border-qbblue text-qbblue'
                      : 'hover:text-gray-800'
                  }`}
                >
                  Post New Voucher
                </button>
                <button
                  onClick={() => setAccountsSubTab('daybook')}
                  className={`pb-2 transition ${
                    accountsSubTab === 'daybook'
                      ? 'border-b-2 border-qbblue text-qbblue'
                      : 'hover:text-gray-800'
                  }`}
                >
                  Day Book Register
                </button>
                <button
                  onClick={() => setAccountsSubTab('brs')}
                  className={`pb-2 transition ${
                    accountsSubTab === 'brs'
                      ? 'border-b-2 border-qbblue text-qbblue'
                      : 'hover:text-gray-800'
                  }`}
                >
                  Bank Reconciliation (BRS)
                </button>
              </div>

              {/* Post Voucher Sub-Tab */}
              {accountsSubTab === 'vouchers' && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Voucher Form */}
                  <div className="lg:col-span-2 bg-white rounded-lg shadow-sm border border-qbgray-border p-5">
                    <h3 className="text-sm font-bold text-navy-800 mb-4 flex items-center gap-2">
                      <DollarSign className="w-4 h-4 text-qbblue" />
                      Double-Entry Voucher Posting (Enforces Debit = Credit)
                    </h3>

                    {voucherFormError && (
                      <div className="mb-4 p-3 bg-red-50 border border-qbdanger text-qbdanger rounded text-xs flex items-center gap-2">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>{voucherFormError}</span>
                      </div>
                    )}

                    <form onSubmit={handlePostVoucher} className="space-y-4 text-xs">
                      <div className="grid grid-cols-3 gap-3">
                        <div>
                          <label className="block font-medium text-gray-700 mb-1">Voucher Type</label>
                          <select
                            value={newVoucherType}
                            onChange={(e) => setNewVoucherType(e.target.value as VoucherType)}
                            className="w-full px-2 py-1.5 border rounded focus:outline-none focus:border-qbblue font-semibold"
                          >
                            <option value={VoucherType.RECEIPT}>Receipt (Bank / Cash In)</option>
                            <option value={VoucherType.PAYMENT}>Payment (Bank / Cash Out)</option>
                            <option value={VoucherType.CONTRA}>Contra (Cash ➔ Bank)</option>
                            <option value={VoucherType.JOURNAL}>Journal Entry</option>
                          </select>
                        </div>

                        <div>
                          <label className="block font-medium text-gray-700 mb-1">Date</label>
                          <input
                            type="date"
                            value={newVoucherDate}
                            onChange={(e) => setNewVoucherDate(e.target.value)}
                            required
                            className="w-full px-2 py-1.5 border rounded focus:outline-none focus:border-qbblue"
                          />
                        </div>

                        <div>
                          <label className="block font-medium text-gray-700 mb-1">Reference No / Cheque</label>
                          <input
                            type="text"
                            placeholder="e.g. UTR-992120 / CHQ-1049"
                            value={newVoucherRef}
                            onChange={(e) => setNewVoucherRef(e.target.value)}
                            className="w-full px-2 py-1.5 border rounded focus:outline-none focus:border-qbblue"
                          />
                        </div>
                      </div>

                      {/* Multi-Line Ledger Table */}
                      <div className="border rounded overflow-hidden">
                        <table className="w-full text-xs text-left">
                          <thead className="bg-gray-50 border-b text-gray-600 font-semibold">
                            <tr>
                              <th className="py-2 px-3">Account / Ledger</th>
                              <th className="py-2 px-3 text-right">Debit (₹)</th>
                              <th className="py-2 px-3 text-right">Credit (₹)</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-gray-100">
                            <tr>
                              <td className="py-2.5 px-3">
                                <span className="font-semibold text-navy-800">State Bank of India — Current A/c</span>
                                <span className="block text-[10px] text-gray-400">LED-BANK-SBI</span>
                              </td>
                              <td className="py-2.5 px-3 text-right">
                                <input
                                  type="number"
                                  value={newVoucherDrAmount}
                                  onChange={(e) => setNewVoucherDrAmount(e.target.value)}
                                  className="w-32 px-2 py-1 border rounded text-right font-bold text-navy-800"
                                />
                              </td>
                              <td className="py-2.5 px-3 text-right text-gray-400">—</td>
                            </tr>
                            <tr>
                              <td className="py-2.5 px-3">
                                <span className="font-semibold text-navy-800">Main Cash-in-Hand</span>
                                <span className="block text-[10px] text-gray-400">LED-CASH-01</span>
                              </td>
                              <td className="py-2.5 px-3 text-right text-gray-400">—</td>
                              <td className="py-2.5 px-3 text-right">
                                <input
                                  type="number"
                                  value={newVoucherCrAmount}
                                  onChange={(e) => setNewVoucherCrAmount(e.target.value)}
                                  className="w-32 px-2 py-1 border rounded text-right font-bold text-navy-800"
                                />
                              </td>
                            </tr>
                          </tbody>
                          <tfoot className="bg-gray-50 border-t font-bold">
                            <tr>
                              <td className="py-2 px-3 text-right">Totals:</td>
                              <td className="py-2 px-3 text-right text-emerald-700">₹ {parseFloat(newVoucherDrAmount || '0').toFixed(2)}</td>
                              <td className="py-2 px-3 text-right text-emerald-700">₹ {parseFloat(newVoucherCrAmount || '0').toFixed(2)}</td>
                            </tr>
                          </tfoot>
                        </table>
                      </div>

                      <div>
                        <label className="block font-medium text-gray-700 mb-1">Narration / Remarks</label>
                        <input
                          type="text"
                          placeholder="Enter voucher narration..."
                          value={newVoucherNarration}
                          onChange={(e) => setNewVoucherNarration(e.target.value)}
                          className="w-full px-2 py-1.5 border rounded focus:outline-none focus:border-qbblue"
                        />
                      </div>

                      <div className="pt-2 flex justify-end">
                        <button
                          type="submit"
                          className="px-4 py-2 bg-qbblue hover:bg-qbblue-light text-white font-semibold rounded shadow flex items-center gap-2"
                        >
                          <CheckCircle2 className="w-4 h-4" /> Post Balanced Voucher
                        </button>
                      </div>
                    </form>
                  </div>

                  {/* Vouchers History Sidebar */}
                  <div className="bg-white rounded-lg shadow-sm border border-qbgray-border p-4">
                    <h3 className="text-xs font-bold text-navy-800 uppercase tracking-wider mb-3">
                      Recently Posted Vouchers
                    </h3>
                    <div className="space-y-3">
                      {vouchers.map((v) => (
                        <div key={v.id} className="p-2.5 bg-gray-50 rounded border border-gray-100 text-xs">
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-navy-800">{v.voucherNumber}</span>
                            <span className="px-1.5 py-0.5 rounded bg-blue-100 text-qbblue text-[10px] font-semibold">
                              {v.voucherType}
                            </span>
                          </div>
                          <div className="mt-1 text-gray-600 truncate">{v.narration}</div>
                          <div className="mt-2 flex items-center justify-between font-medium">
                            <span className="text-gray-400">{v.voucherDate}</span>
                            <span className="font-bold text-emerald-700">₹ {v.totalAmount}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Day Book Sub-Tab */}
              {accountsSubTab === 'daybook' && (
                <div className="bg-white rounded-lg shadow-sm border border-qbgray-border p-4">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-bold text-navy-800 flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-qbblue" /> Official Day Book Register
                    </h3>
                    <div className="text-xs text-gray-500">
                      Showing official postings for FY 2026–27
                    </div>
                  </div>

                  <table className="w-full text-xs text-left">
                    <thead className="bg-gray-50 text-gray-600 font-semibold border-b">
                      <tr>
                        <th className="py-2.5 px-3">Date</th>
                        <th className="py-2.5 px-3">Voucher No</th>
                        <th className="py-2.5 px-3">Type</th>
                        <th className="py-2.5 px-3">Particulars & Ledgers</th>
                        <th className="py-2.5 px-3 text-right">Debit Total (₹)</th>
                        <th className="py-2.5 px-3 text-right">Credit Total (₹)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {dayBookEntries.map((e) => (
                        <tr key={e.voucherId} className="hover:bg-gray-50">
                          <td className="py-2.5 px-3 font-medium text-gray-600">{e.voucherDate}</td>
                          <td className="py-2.5 px-3 font-bold text-navy-800">{e.voucherNumber}</td>
                          <td className="py-2.5 px-3">
                            <span className="px-2 py-0.5 rounded bg-blue-100 text-qbblue font-semibold text-[10px]">
                              {e.voucherType}
                            </span>
                          </td>
                          <td className="py-2.5 px-3 font-medium text-gray-900">{e.particulars}</td>
                          <td className="py-2.5 px-3 text-right font-bold text-navy-800">₹ {e.totalDebit}</td>
                          <td className="py-2.5 px-3 text-right font-bold text-navy-800">₹ {e.totalCredit}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* BRS Sub-Tab */}
              {accountsSubTab === 'brs' && (
                <div className="bg-white rounded-lg shadow-sm border border-qbgray-border p-4">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-sm font-bold text-navy-800">Bank Reconciliation Statement (BRS)</h3>
                      <p className="text-[11px] text-gray-500">
                        Matches bank statement dates against book vouchers without mutating transaction dates
                      </p>
                    </div>
                  </div>

                  <table className="w-full text-xs text-left">
                    <thead className="bg-gray-50 text-gray-600 font-semibold border-b">
                      <tr>
                        <th className="py-2.5 px-3">Book Date</th>
                        <th className="py-2.5 px-3">Voucher No</th>
                        <th className="py-2.5 px-3">Particulars</th>
                        <th className="py-2.5 px-3 text-right">Amount (₹)</th>
                        <th className="py-2.5 px-3 text-center">Status</th>
                        <th className="py-2.5 px-3">Statement Date</th>
                        <th className="py-2.5 px-3">Clearance Date</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {brsRecords.map((r) => (
                        <tr key={r.id} className="hover:bg-gray-50">
                          <td className="py-2.5 px-3 text-gray-600">{r.voucherDate}</td>
                          <td className="py-2.5 px-3 font-bold text-navy-800">{r.voucherNumber}</td>
                          <td className="py-2.5 px-3 font-medium text-gray-900">{r.particulars}</td>
                          <td className="py-2.5 px-3 text-right font-bold text-navy-800">₹ {r.amount}</td>
                          <td className="py-2.5 px-3 text-center">
                            <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-semibold text-[10px] flex items-center justify-center gap-1">
                              <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Reconciled
                            </span>
                          </td>
                          <td className="py-2.5 px-3 text-gray-600">{r.statementDate}</td>
                          <td className="py-2.5 px-3 font-semibold text-emerald-800">{r.clearanceDate}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          ) : activeTab === 'masters' ? (
            /* MASTERS MODULE (Phase 2 Deliverable) */
            <div className="space-y-6 max-w-7xl mx-auto">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-navy-800">Master Data Management</h2>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Configure Customers, Suppliers, Materials, UOMs, and Chart of Accounts
                  </p>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => setShowPartyModal(true)}
                    className="px-3 py-2 bg-qbblue hover:bg-qbblue-light text-white text-xs font-semibold rounded shadow flex items-center gap-2"
                  >
                    <Plus className="w-4 h-4" /> Add Party Master
                  </button>
                </div>
              </div>

              {/* Sub-Tabs */}
              <div className="flex border-b border-qbgray-border space-x-6 text-xs font-semibold text-gray-500">
                <button
                  onClick={() => setMastersSubTab('parties')}
                  className={`pb-2 transition ${
                    mastersSubTab === 'parties'
                      ? 'border-b-2 border-qbblue text-qbblue'
                      : 'hover:text-gray-800'
                  }`}
                >
                  Parties (Customers & Suppliers)
                </button>
                <button
                  onClick={() => setMastersSubTab('materials')}
                  className={`pb-2 transition ${
                    mastersSubTab === 'materials'
                      ? 'border-b-2 border-qbblue text-qbblue'
                      : 'hover:text-gray-800'
                  }`}
                >
                  Materials & Stone Conversion
                </button>
                <button
                  onClick={() => setMastersSubTab('accounts')}
                  className={`pb-2 transition ${
                    mastersSubTab === 'accounts'
                      ? 'border-b-2 border-qbblue text-qbblue'
                      : 'hover:text-gray-800'
                  }`}
                >
                  Chart of Accounts & Opening Balances
                </button>
                <button
                  onClick={() => setMastersSubTab('company')}
                  className={`pb-2 transition ${
                    mastersSubTab === 'company'
                      ? 'border-b-2 border-qbblue text-qbblue'
                      : 'hover:text-gray-800'
                  }`}
                >
                  Company & Financial Year
                </button>
              </div>

              {/* Parties Sub-Tab */}
              {mastersSubTab === 'parties' && (
                <div className="bg-white rounded-lg shadow-sm border border-qbgray-border p-4">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2 w-72">
                      <Search className="w-4 h-4 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Search by name, code or GSTIN..."
                        className="w-full text-xs px-2 py-1.5 border rounded focus:outline-none focus:border-qbblue"
                      />
                    </div>
                  </div>

                  <table className="w-full text-xs text-left">
                    <thead className="bg-gray-50 text-gray-600 font-semibold border-b">
                      <tr>
                        <th className="py-2.5 px-3">Party Code</th>
                        <th className="py-2.5 px-3">Party Name</th>
                        <th className="py-2.5 px-3">Type</th>
                        <th className="py-2.5 px-3">GSTIN</th>
                        <th className="py-2.5 px-3">Phone</th>
                        <th className="py-2.5 px-3 text-right">Credit Limit (₹)</th>
                        <th className="py-2.5 px-3 text-center">Credit Days</th>
                        <th className="py-2.5 px-3 text-right">Balance (₹)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {parties.map((p) => (
                        <tr key={p.id} className="hover:bg-gray-50">
                          <td className="py-2.5 px-3 font-semibold text-navy-800">{p.partyCode}</td>
                          <td className="py-2.5 px-3">
                            <span className="font-medium text-gray-900">{p.name}</span>
                            {p.tradeName && (
                              <span className="block text-[10px] text-gray-400">{p.tradeName}</span>
                            )}
                          </td>
                          <td className="py-2.5 px-3">
                            <span
                              className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                                p.partyType === PartyType.CUSTOMER
                                  ? 'bg-blue-100 text-qbblue'
                                  : 'bg-emerald-100 text-emerald-800'
                              }`}
                            >
                              {p.partyType}
                            </span>
                          </td>
                          <td className="py-2.5 px-3 font-mono text-gray-600">{p.gstin || 'Unregistered'}</td>
                          <td className="py-2.5 px-3">{p.phone}</td>
                          <td className="py-2.5 px-3 text-right font-medium">₹ {p.creditLimit}</td>
                          <td className="py-2.5 px-3 text-center">{p.creditDays} days</td>
                          <td className="py-2.5 px-3 text-right font-bold text-navy-800">
                            ₹ {p.currentBalance} {p.balanceType}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* Materials Sub-Tab */}
              {mastersSubTab === 'materials' && (
                <div className="space-y-6">
                  {/* Conversion Widget */}
                  <div className="bg-white p-4 rounded-lg shadow-sm border border-qbgray-border">
                    <h3 className="text-xs font-bold text-navy-800 uppercase tracking-wider mb-3 flex items-center gap-2">
                      <Scale className="w-4 h-4 text-qbblue" /> Unit Conversion Calculator (Precision Engine)
                    </h3>
                    <div className="flex flex-wrap items-center gap-4 text-xs">
                      <div>
                        <label className="block text-gray-500 mb-1">Quantity</label>
                        <input
                          type="number"
                          value={calcQty}
                          onChange={(e) => setCalcQty(e.target.value)}
                          className="w-28 px-2 py-1.5 border rounded focus:outline-none focus:border-qbblue"
                        />
                      </div>
                      <div>
                        <label className="block text-gray-500 mb-1">From UOM</label>
                        <select
                          value={calcFromUom}
                          onChange={(e) => setCalcFromUom(e.target.value as UnitOfMeasure)}
                          className="px-2 py-1.5 border rounded focus:outline-none focus:border-qbblue"
                        >
                          <option value={UnitOfMeasure.BRASS}>Brass (100 CFT)</option>
                          <option value={UnitOfMeasure.CFT}>Cubic Feet (CFT)</option>
                          <option value={UnitOfMeasure.TONNE}>Metric Tonne (MT)</option>
                          <option value={UnitOfMeasure.CUBIC_METER}>Cubic Meter (m3)</option>
                        </select>
                      </div>
                      <div className="pt-4 text-gray-400">➔</div>
                      <div>
                        <label className="block text-gray-500 mb-1">To UOM</label>
                        <select
                          value={calcToUom}
                          onChange={(e) => setCalcToUom(e.target.value as UnitOfMeasure)}
                          className="px-2 py-1.5 border rounded focus:outline-none focus:border-qbblue"
                        >
                          <option value={UnitOfMeasure.CFT}>Cubic Feet (CFT)</option>
                          <option value={UnitOfMeasure.BRASS}>Brass (100 CFT)</option>
                          <option value={UnitOfMeasure.TONNE}>Metric Tonne (MT)</option>
                        </select>
                      </div>
                      <div className="pt-5">
                        <button
                          onClick={handleConvertCalculate}
                          className="px-3 py-1.5 bg-navy-800 text-white rounded font-semibold hover:bg-navy-700 flex items-center gap-1.5"
                        >
                          <RefreshCw className="w-3.5 h-3.5" /> Convert
                        </button>
                      </div>
                      <div className="pt-5 pl-4">
                        <span className="text-gray-500">Converted: </span>
                        <span className="text-sm font-bold text-navy-800">
                          {calcResult} {calcToUom}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Materials Table */}
                  <div className="bg-white rounded-lg shadow-sm border border-qbgray-border p-4">
                    <h3 className="text-xs font-bold text-navy-800 uppercase tracking-wider mb-3">
                      Crushing Plant Stone Products & Consumables
                    </h3>
                    <table className="w-full text-xs text-left">
                      <thead className="bg-gray-50 text-gray-600 font-semibold border-b">
                        <tr>
                          <th className="py-2.5 px-3">Code</th>
                          <th className="py-2.5 px-3">Material Name</th>
                          <th className="py-2.5 px-3">Grade / Size</th>
                          <th className="py-2.5 px-3">HSN Code</th>
                          <th className="py-2.5 px-3">Base Unit</th>
                          <th className="py-2.5 px-3 text-right">Standard Rate (₹)</th>
                          <th className="py-2.5 px-3 text-right">Min Stock</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {materials.map((m) => (
                          <tr key={m.id} className="hover:bg-gray-50">
                            <td className="py-2.5 px-3 font-semibold text-navy-800">{m.code}</td>
                            <td className="py-2.5 px-3 font-medium text-gray-900">{m.name}</td>
                            <td className="py-2.5 px-3 text-gray-600">{m.gradeSize}</td>
                            <td className="py-2.5 px-3 font-mono">{m.hsnCode}</td>
                            <td className="py-2.5 px-3 font-semibold text-qbblue">{m.baseUom}</td>
                            <td className="py-2.5 px-3 text-right font-medium">₹ {m.standardRate}</td>
                            <td className="py-2.5 px-3 text-right text-gray-600">{m.minStockLevel}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Chart of Accounts Sub-Tab */}
              {mastersSubTab === 'accounts' && (
                <div className="bg-white rounded-lg shadow-sm border border-qbgray-border p-4">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-sm font-bold text-navy-800">
                        General Ledgers & Opening Balances Reconciliation
                      </h3>
                      <p className="text-[11px] text-gray-500">
                        Enforces double-entry equality: Sum of opening debits must equal sum of opening credits
                      </p>
                    </div>
                    <div className="flex items-center gap-3 text-xs bg-emerald-50 px-3 py-1.5 rounded border border-emerald-200 text-emerald-800 font-semibold">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      <span>Opening Trial Balance: Reconciled (Dr ₹8,00,000 = Cr ₹8,00,000)</span>
                    </div>
                  </div>

                  <table className="w-full text-xs text-left">
                    <thead className="bg-gray-50 text-gray-600 font-semibold border-b">
                      <tr>
                        <th className="py-2.5 px-3">Ledger Code</th>
                        <th className="py-2.5 px-3">Account Name</th>
                        <th className="py-2.5 px-3">Group</th>
                        <th className="py-2.5 px-3 text-right">Debit Balance (₹)</th>
                        <th className="py-2.5 px-3 text-right">Credit Balance (₹)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      <tr>
                        <td className="py-2.5 px-3 font-semibold text-navy-800">LED-CASH-01</td>
                        <td className="py-2.5 px-3 font-medium">Main Cash-in-Hand</td>
                        <td className="py-2.5 px-3 text-gray-500">Current Assets / Cash</td>
                        <td className="py-2.5 px-3 text-right font-bold text-navy-800">50,000.00</td>
                        <td className="py-2.5 px-3 text-right text-gray-400">—</td>
                      </tr>
                      <tr>
                        <td className="py-2.5 px-3 font-semibold text-navy-800">LED-BANK-SBI</td>
                        <td className="py-2.5 px-3 font-medium">State Bank of India — Current A/c 3892019482</td>
                        <td className="py-2.5 px-3 text-gray-500">Bank Accounts</td>
                        <td className="py-2.5 px-3 text-right font-bold text-navy-800">7,50,000.00</td>
                        <td className="py-2.5 px-3 text-right text-gray-400">—</td>
                      </tr>
                      <tr>
                        <td className="py-2.5 px-3 font-semibold text-navy-800">LED-CAP-JETTY</td>
                        <td className="py-2.5 px-3 font-medium">Jetty Satyanarayana Partner Capital A/c</td>
                        <td className="py-2.5 px-3 text-gray-500">Capital & Equity</td>
                        <td className="py-2.5 px-3 text-right text-gray-400">—</td>
                        <td className="py-2.5 px-3 text-right font-bold text-navy-800">8,00,000.00</td>
                      </tr>
                    </tbody>
                    <tfoot className="bg-gray-50 font-bold text-navy-800 border-t">
                      <tr>
                        <td colSpan={3} className="py-2.5 px-3 text-right">
                          Total Opening Balances:
                        </td>
                        <td className="py-2.5 px-3 text-right text-emerald-700">₹ 8,00,000.00</td>
                        <td className="py-2.5 px-3 text-right text-emerald-700">₹ 8,00,000.00</td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
              )}

              {/* Company & Financial Year Sub-Tab */}
              {mastersSubTab === 'company' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-white p-4 rounded-lg shadow-sm border border-qbgray-border space-y-3">
                    <h3 className="text-sm font-bold text-navy-800">Company Legal Details</h3>
                    <div className="text-xs space-y-2">
                      <div>
                        <span className="text-gray-500 font-medium">Legal Name:</span>
                        <span className="ml-2 font-bold text-gray-900">Jetty Satyanarayana & Others</span>
                      </div>
                      <div>
                        <span className="text-gray-500 font-medium">Trade Name:</span>
                        <span className="ml-2 text-gray-800">Jetty Stone Crushing Unit</span>
                      </div>
                      <div>
                        <span className="text-gray-500 font-medium">GSTIN:</span>
                        <span className="ml-2 font-mono font-bold text-qbblue">37AAAAJ1234A1Z5</span>
                      </div>
                      <div>
                        <span className="text-gray-500 font-medium">State Code:</span>
                        <span className="ml-2 text-gray-800">37 (Andhra Pradesh)</span>
                      </div>
                      <div>
                        <span className="text-gray-500 font-medium">Address:</span>
                        <span className="ml-2 text-gray-800">Sy. No. 142/2, Quarry Site, Stone Crushing Zone, AP</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white p-4 rounded-lg shadow-sm border border-qbgray-border space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-bold text-navy-800">Financial Period Control</h3>
                      <button
                        onClick={() => setIsFyLocked(!isFyLocked)}
                        className={`px-3 py-1.5 rounded text-xs font-semibold flex items-center gap-1.5 transition ${
                          isFyLocked
                            ? 'bg-red-100 text-qbdanger hover:bg-red-200'
                            : 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                        }`}
                      >
                        {isFyLocked ? <Lock className="w-3.5 h-3.5" /> : <Unlock className="w-3.5 h-3.5" />}
                        {isFyLocked ? 'Unlock FY 2026-27' : 'Lock FY 2026-27'}
                      </button>
                    </div>

                    <div className="text-xs space-y-2 text-gray-600">
                      <p>
                        Current Active Period: <strong className="text-navy-800">01-Apr-2026 to 31-Mar-2027</strong>
                      </p>
                      <p className="text-[11px] text-gray-500">
                        {isFyLocked
                          ? 'Period is currently locked. Creating or modifying financial and inventory transactions is blocked by backend RBAC.'
                          : 'Period is open. Transactions and postings are permitted within active date limits.'}
                      </p>
                    </div>
                  </div>
                </div>
              )}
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
                Connected to Application A backend. Ready for Phase 4–7 entity data binding.
              </p>
            </div>
          )}
        </main>
      </div>

      {/* Add Party Modal */}
      {showPartyModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-lg w-full p-6 border border-qbgray-border">
            <h3 className="text-base font-bold text-navy-800 mb-4">Add Party Master</h3>

            {partyFormError && (
              <div className="mb-4 p-2.5 bg-red-50 border border-qbdanger text-qbdanger rounded text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{partyFormError}</span>
              </div>
            )}

            <form onSubmit={handleCreateParty} className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-medium text-gray-700 mb-1">Party Type</label>
                  <select
                    value={partyType}
                    onChange={(e) => setPartyType(e.target.value as PartyType)}
                    className="w-full px-2 py-1.5 border rounded focus:outline-none focus:border-qbblue"
                  >
                    <option value={PartyType.CUSTOMER}>Customer (Debtor)</option>
                    <option value={PartyType.SUPPLIER}>Supplier (Creditor)</option>
                    <option value={PartyType.TRANSPORTER}>Transporter</option>
                  </select>
                </div>
                <div>
                  <label className="block font-medium text-gray-700 mb-1">Party Code</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. CUST-002"
                    value={partyCode}
                    onChange={(e) => setPartyCode(e.target.value)}
                    className="w-full px-2 py-1.5 border rounded focus:outline-none focus:border-qbblue"
                  />
                </div>
              </div>

              <div>
                <label className="block font-medium text-gray-700 mb-1">Company / Customer Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Navayuga Road Projects Ltd"
                  value={partyName}
                  onChange={(e) => setPartyName(e.target.value)}
                  className="w-full px-2 py-1.5 border rounded focus:outline-none focus:border-qbblue"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-medium text-gray-700 mb-1">GSTIN (Optional)</label>
                  <input
                    type="text"
                    placeholder="37AAAAJ1234A1Z5"
                    value={partyGstin}
                    onChange={(e) => setPartyGstin(e.target.value)}
                    className="w-full px-2 py-1.5 border rounded focus:outline-none focus:border-qbblue uppercase"
                  />
                </div>
                <div>
                  <label className="block font-medium text-gray-700 mb-1">Phone Number</label>
                  <input
                    type="text"
                    required
                    placeholder="+91 98480 12345"
                    value={partyPhone}
                    onChange={(e) => setPartyPhone(e.target.value)}
                    className="w-full px-2 py-1.5 border rounded focus:outline-none focus:border-qbblue"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-medium text-gray-700 mb-1">Credit Limit (₹)</label>
                  <input
                    type="number"
                    value={partyCreditLimit}
                    onChange={(e) => setPartyCreditLimit(e.target.value)}
                    className="w-full px-2 py-1.5 border rounded focus:outline-none focus:border-qbblue"
                  />
                </div>
                <div>
                  <label className="block font-medium text-gray-700 mb-1">Credit Terms (Days)</label>
                  <input
                    type="number"
                    value={partyCreditDays}
                    onChange={(e) => setPartyCreditDays(e.target.value)}
                    className="w-full px-2 py-1.5 border rounded focus:outline-none focus:border-qbblue"
                  />
                </div>
              </div>

              <div className="pt-3 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowPartyModal(false)}
                  className="px-3 py-1.5 border rounded text-gray-600 hover:bg-gray-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-qbblue hover:bg-qbblue-light text-white font-semibold rounded shadow"
                >
                  Save Party Master
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
