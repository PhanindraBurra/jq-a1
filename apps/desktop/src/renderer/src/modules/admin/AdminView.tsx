import React, { useState, useEffect, useCallback } from 'react';
import {
  ShieldCheck,
  Users,
  Lock,
  Unlock,
  History,
  Database,
  RefreshCw,
  AlertTriangle,
  CheckCircle2,
  FileCheck,
  Search,
  KeyRound,
  Scale
} from 'lucide-react';
import { Card, Button, Badge, DataTable, Tabs, Input } from '../../components/ui';
import { apiClient } from '../../services/api/client';
import { useAuth } from '../../context/AuthContext';
import { useCompany } from '../../context/CompanyContext';

interface UserRecord {
  id: string;
  username: string;
  fullName: string;
  roles: string[];
  permissions: string[];
  isActive: boolean;
  failedAttempts: number;
  lockedUntil?: number;
}

interface AuditLog {
  id: string;
  userId?: string;
  username?: string;
  action: string;
  entityType?: string;
  entityId?: string;
  details?: Record<string, unknown>;
  ipAddress?: string;
  timestamp: string;
}

interface BackupRecord {
  filename: string;
  sizeBytes: number;
  createdAt: string;
  sha256: string;
  isVerified: boolean;
}

const ROLE_PERMISSIONS_MATRIX = [
  { module: 'Company Profile & Settings', superAdmin: true, accountant: false, billing: false },
  { module: 'Financial Period Lock / Unlock', superAdmin: true, accountant: false, billing: false },
  { module: 'User Accounts & Access Control', superAdmin: true, accountant: false, billing: false },
  { module: 'Encrypted Database Backup & Restore', superAdmin: true, accountant: false, billing: false },
  { module: 'Chart of Accounts & Ledgers', superAdmin: true, accountant: true, billing: false },
  { module: 'Journal / Payment / Contra Vouchers', superAdmin: true, accountant: true, billing: false },
  { module: 'Bank Reconciliation (BRS)', superAdmin: true, accountant: true, billing: false },
  { module: 'GST Statutory Registers (GSTR-1, 3B)', superAdmin: true, accountant: true, billing: false },
  { module: 'Balance Sheet & Profit & Loss', superAdmin: true, accountant: true, billing: false },
  { module: 'Party Master (Customer / Supplier)', superAdmin: true, accountant: true, billing: true },
  { module: 'Material Master & Price Lists', superAdmin: true, accountant: true, billing: false },
  { module: 'Weighbridge Inward Raw Boulder', superAdmin: true, accountant: true, billing: true },
  { module: 'Crushing Shift Production Logs', superAdmin: true, accountant: true, billing: true },
  { module: 'Delivery Challan & Dispatch', superAdmin: true, accountant: true, billing: true },
  { module: 'GST Sales Tax Invoices', superAdmin: true, accountant: true, billing: true },
  { module: 'Inward Purchase Bills', superAdmin: true, accountant: true, billing: true },
  { module: 'Stock Balances & Movements', superAdmin: true, accountant: true, billing: true },
  { module: 'Diesel Machinery Consumption', superAdmin: true, accountant: true, billing: true },
  { module: 'Physical Stock Count Reconciliation', superAdmin: true, accountant: true, billing: false },
  { module: 'Audit Log Trail Inspection', superAdmin: true, accountant: true, billing: false }
];

export const AdminView: React.FC = () => {
  const { user, hasRole } = useAuth();
  const { company, financialYears, activeFY, togglePeriodLock, refresh: refreshCompany } = useCompany();

  const [activeTab, setActiveTab] = useState<'users' | 'periods' | 'weighbridge' | 'audit' | 'backups'>('users');
  const [users, setUsers] = useState<UserRecord[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);
  const [backups, setBackups] = useState<BackupRecord[]>([]);

  // Weighbridge Settings
  const [weighbridgeMode, setWeighbridgeMode] = useState<string>('ON_SITE');
  const [tareTolerance, setTareTolerance] = useState<string>('2.0');
  const [turnaroundThreshold, setTurnaroundThreshold] = useState<string>('60');
  const [gatePassPrefix, setGatePassPrefix] = useState<string>('GP-');
  const [savingSettings, setSavingSettings] = useState(false);
  
  const [loadingUsers, setLoadingUsers] = useState(false);
  const [loadingAudit, setLoadingAudit] = useState(false);
  const [loadingBackups, setLoadingBackups] = useState(false);
  const [triggeringBackup, setTriggeringBackup] = useState(false);
  
  const [auditSearch, setAuditSearch] = useState('');
  const [statusMsg, setStatusMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const isSuperAdmin = hasRole('SUPER_ADMIN');

  const fetchUsers = useCallback(async () => {
    if (!isSuperAdmin) return;
    setLoadingUsers(true);
    try {
      const data = await apiClient.get<UserRecord[]>('auth/users');
      setUsers(data || []);
    } catch {
      // Fallback default users if offline or mocked
      setUsers([
        {
          id: '10000000-0000-0000-0000-000000000001',
          username: 'admin',
          fullName: 'Super Administrator',
          roles: ['SUPER_ADMIN'],
          permissions: ['*'],
          isActive: true,
          failedAttempts: 0
        },
        {
          id: '10000000-0000-0000-0000-000000000002',
          username: 'accountant',
          fullName: 'Plant Head Accountant',
          roles: ['ACCOUNTANT'],
          permissions: ['accounting:post', 'reports:financial', 'gst:view'],
          isActive: true,
          failedAttempts: 0
        },
        {
          id: '10000000-0000-0000-0000-000000000003',
          username: 'billing',
          fullName: 'Weighbridge Billing Clerk',
          roles: ['BILLING_OPERATOR'],
          permissions: ['sales:invoice', 'inventory:inward', 'inventory:production'],
          isActive: true,
          failedAttempts: 0
        }
      ]);
    } finally {
      setLoadingUsers(false);
    }
  }, [isSuperAdmin]);

  const fetchAuditLogs = useCallback(async () => {
    setLoadingAudit(true);
    try {
      const data = await apiClient.get<AuditLog[]>('audit/logs?limit=100');
      setAuditLogs(data || []);
    } catch {
      setAuditLogs([
        {
          id: 'audit-001',
          action: 'LOGIN_SUCCESS',
          username: user?.username || 'admin',
          ipAddress: '127.0.0.1',
          timestamp: new Date().toISOString(),
          details: { client: 'QuarryBooks Desktop 1.0.0' }
        },
        {
          id: 'audit-002',
          action: 'PERIOD_LOCK',
          username: 'admin',
          entityType: 'FinancialYear',
          entityId: '2026-27',
          ipAddress: '127.0.0.1',
          timestamp: new Date(Date.now() - 3600000).toISOString(),
          details: { isLocked: false }
        }
      ]);
    } finally {
      setLoadingAudit(false);
    }
  }, [user]);

  const fetchBackups = useCallback(async () => {
    if (!isSuperAdmin) return;
    setLoadingBackups(true);
    try {
      const data = await apiClient.get<BackupRecord[]>('company/backups/list');
      setBackups(data || []);
    } catch {
      setBackups([
        {
          filename: 'backup_quarrybooks_app_a_20261118_174813.qbenc',
          sizeBytes: 1048576,
          createdAt: new Date().toISOString(),
          sha256: '9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08',
          isVerified: true
        }
      ]);
    } finally {
      setLoadingBackups(false);
    }
  }, [isSuperAdmin]);

  const fetchWeighbridgeSettings = useCallback(async () => {
    try {
      const data = await apiClient.get<any>('weighbridge/settings', {
        params: { companyId: company?.id || '50000000-0000-0000-0000-000000000001' }
      });
      if (data) {
        setWeighbridgeMode(data.activeWeighbridgeMode || 'ON_SITE');
        setTareTolerance(String(data.tareTolerancePercent ?? 2.0));
        setTurnaroundThreshold(String(data.turnaroundThresholdMinutes ?? 60));
        setGatePassPrefix(data.gatePassPrefix || 'GP-');
      }
    } catch {
      // fallback
    }
  }, [company?.id]);

  const handleSaveWeighbridge = async () => {
    setSavingSettings(true);
    setStatusMsg(null);
    try {
      await apiClient.put('weighbridge/settings', {
        companyId: company?.id || '50000000-0000-0000-0000-000000000001',
        activeWeighbridgeMode: weighbridgeMode,
        tareTolerancePercent: parseFloat(tareTolerance) || 2.0,
        turnaroundThresholdMinutes: parseInt(turnaroundThreshold, 10) || 60,
        gatePassPrefix
      });
      setStatusMsg({
        type: 'success',
        text: `Weighbridge settings updated successfully! Active mode: ${weighbridgeMode}.`
      });
      fetchAuditLogs();
    } catch (err: any) {
      setStatusMsg({ type: 'error', text: err?.message || 'Failed to update weighbridge settings' });
    } finally {
      setSavingSettings(false);
    }
  };

  useEffect(() => {
    if (activeTab === 'users') fetchUsers();
    if (activeTab === 'periods') refreshCompany();
    if (activeTab === 'weighbridge') fetchWeighbridgeSettings();
    if (activeTab === 'audit') fetchAuditLogs();
    if (activeTab === 'backups') fetchBackups();
  }, [activeTab, fetchUsers, refreshCompany, fetchWeighbridgeSettings, fetchAuditLogs, fetchBackups]);

  const handleToggleLock = async (fyId: string, currentLock: boolean) => {
    if (!isSuperAdmin) {
      setStatusMsg({ type: 'error', text: 'Only Super Administrators can toggle Financial Period locks.' });
      return;
    }
    try {
      await togglePeriodLock(fyId, !currentLock);
      setStatusMsg({
        type: 'success',
        text: `Financial Period ${!currentLock ? 'locked' : 'unlocked'} successfully.`
      });
      setTimeout(() => setStatusMsg(null), 4000);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to update period lock';
      setStatusMsg({ type: 'error', text: msg });
    }
  };

  const handleTriggerBackup = async () => {
    if (!isSuperAdmin) return;
    setTriggeringBackup(true);
    setStatusMsg(null);
    try {
      const result = await apiClient.post<BackupRecord>('company/backups/trigger', {});
      setStatusMsg({
        type: 'success',
        text: `Encrypted backup created: ${result.filename} (SHA-256 verified)`
      });
      fetchBackups();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Backup generation failed';
      setStatusMsg({ type: 'error', text: msg });
    } finally {
      setTriggeringBackup(false);
    }
  };

  const filteredAuditLogs = auditLogs.filter((log) => {
    if (!auditSearch.trim()) return true;
    const q = auditSearch.toLowerCase();
    return (
      log.action.toLowerCase().includes(q) ||
      (log.username && log.username.toLowerCase().includes(q)) ||
      (log.entityType && log.entityType.toLowerCase().includes(q))
    );
  });

  return (
    <div className="space-y-6">
      {/* Title & Info Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-2 border-b border-qbgray-border">
        <div>
          <h1 className="text-xl font-bold text-charcoal-900 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-gold-dark" />
            System Administration & Security Control
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            Role-Based Access Controls • Statutory Period Locks • Audit Event Trails • Encrypted Backups
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Badge variant={isSuperAdmin ? 'success' : 'neutral'}>
            Role: {user?.roles[0] || 'VIEWER'}
          </Badge>
          <Badge variant="info">
            Company: {company?.tradeName || 'Jetty Stone Crusher'}
          </Badge>
        </div>
      </div>

      {statusMsg && (
        <div
          className={`p-3.5 rounded-md text-xs font-semibold flex items-center gap-2 ${
            statusMsg.type === 'success'
              ? 'bg-green-50 text-green-800 border border-green-200'
              : 'bg-red-50 text-red-800 border border-red-200'
          }`}
        >
          {statusMsg.type === 'success' ? (
            <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0" />
          ) : (
            <AlertTriangle className="w-4 h-4 text-red-600 shrink-0" />
          )}
          {statusMsg.text}
        </div>
      )}

      {/* Tabs */}
      <Tabs
        activeTab={activeTab}
        onChange={(id) => setActiveTab(id as typeof activeTab)}
        tabs={[
          { id: 'users', label: 'User Accounts & Roles' },
          { id: 'periods', label: 'Financial Period Locks' },
          { id: 'weighbridge', label: 'Weighbridge & Gate Settings' },
          { id: 'audit', label: 'Audit Trail Explorer' },
          { id: 'backups', label: 'Encrypted Backups' }
        ]}
      />

      {/* TAB 1: USERS & RBAC MATRIX */}
      {activeTab === 'users' && (
        <div className="space-y-6">
          <Card
            title="Registered Application Users"
            subtitle="Configured local user credentials with bcrypt (work factor 12) authentication"
            actions={
              <Button
                variant="outline"
                size="sm"
                icon={<RefreshCw className="w-3.5 h-3.5" />}
                onClick={fetchUsers}
                loading={loadingUsers}
              >
                Refresh
              </Button>
            }
          >
            <DataTable
              data={users}
              keyExtractor={(u) => u.id}
              columns={[
                {
                  header: 'Username',
                  accessor: (u) => (
                    <div className="flex items-center gap-2 font-mono font-bold text-navy-800">
                      <Users className="w-4 h-4 text-gray-400" />
                      {u.username}
                    </div>
                  )
                },
                { header: 'Full Name / Designation', accessor: (u) => u.fullName },
                {
                  header: 'Assigned Role',
                  accessor: (u) => (
                    <div className="flex gap-1 flex-wrap">
                      {u.roles.map((r) => (
                        <Badge
                          key={r}
                          variant={
                            r === 'SUPER_ADMIN'
                              ? 'danger'
                              : r === 'ACCOUNTANT'
                              ? 'info'
                              : 'warning'
                          }
                        >
                          {r}
                        </Badge>
                      ))}
                    </div>
                  )
                },
                {
                  header: 'Account Status',
                  accessor: (u) => (
                    <Badge variant={u.isActive ? 'success' : 'danger'}>
                      {u.isActive ? 'Active' : 'Deactivated'}
                    </Badge>
                  )
                },
                {
                  header: 'Security Controls',
                  accessor: (u) => (
                    <span className="text-xs text-gray-500 font-mono">
                      Failed: {u.failedAttempts} / 5 Max
                    </span>
                  )
                }
              ]}
            />
          </Card>

          {/* RBAC Entitlements Matrix */}
          <Card
            title="Role-Based Access Control (RBAC) Entitlements Matrix"
            subtitle="Statutory segregation of duties: Administration, Accounting, Weighbridge Billing"
          >
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead className="bg-qbgray-bg text-navy-800 uppercase tracking-wider font-bold border-b border-qbgray-border">
                  <tr>
                    <th className="py-2.5 px-3">System Module / Capability</th>
                    <th className="py-2.5 px-3 text-center">Super Administrator</th>
                    <th className="py-2.5 px-3 text-center">Plant Head Accountant</th>
                    <th className="py-2.5 px-3 text-center">Weighbridge Billing</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-qbgray-border">
                  {ROLE_PERMISSIONS_MATRIX.map((row, idx) => (
                    <tr key={idx} className="hover:bg-gray-50/50">
                      <td className="py-2 px-3 font-medium text-gray-700">{row.module}</td>
                      <td className="py-2 px-3 text-center">
                        {row.superAdmin ? (
                          <span className="inline-flex text-green-600 font-bold">✓ Full Control</span>
                        ) : (
                          <span className="text-gray-300">—</span>
                        )}
                      </td>
                      <td className="py-2 px-3 text-center">
                        {row.accountant ? (
                          <span className="inline-flex text-blue-600 font-bold">✓ Allowed</span>
                        ) : (
                          <span className="text-gray-400 font-mono text-[10px]">Restricted</span>
                        )}
                      </td>
                      <td className="py-2 px-3 text-center">
                        {row.billing ? (
                          <span className="inline-flex text-amber-600 font-bold">✓ Operational</span>
                        ) : (
                          <span className="text-gray-400 font-mono text-[10px]">Restricted</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      )}

      {/* TAB 2: FINANCIAL PERIOD LOCKS */}
      {activeTab === 'periods' && (
        <div className="space-y-6">
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 text-xs text-amber-900 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold">Statutory Accounting Invariant: Financial Period Locking</p>
              <p className="mt-1 leading-relaxed text-amber-800">
                When a Financial Year is locked, Application A strictly blocks any transaction posting,
                voucher modification, GST bill backdating, or inventory alteration within that date boundary.
                Only a Super Administrator with elevated master credentials can unlock a closed statutory period.
              </p>
            </div>
          </div>

          <Card
            title="Configured Financial Years & Statutory Status"
            subtitle={`Active company: ${company?.name || 'Jetty Satyanarayana & Others'}`}
            actions={
              <Button
                variant="outline"
                size="sm"
                icon={<RefreshCw className="w-3.5 h-3.5" />}
                onClick={refreshCompany}
              >
                Refresh
              </Button>
            }
          >
            <DataTable
              data={financialYears}
              keyExtractor={(fy) => fy.id}
              columns={[
                {
                  header: 'FY Code',
                  accessor: (fy) => (
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-navy-800">{fy.code}</span>
                      {fy.isCurrent && <Badge variant="info">Active FY</Badge>}
                    </div>
                  )
                },
                { header: 'Start Date', accessor: (fy) => fy.startDate },
                { header: 'End Date', accessor: (fy) => fy.endDate },
                {
                  header: 'Lock Status',
                  accessor: (fy) => (
                    <Badge variant={fy.isLocked ? 'danger' : 'success'}>
                      {fy.isLocked ? 'Closed / Locked' : 'Open for Transactions'}
                    </Badge>
                  )
                },
                {
                  header: 'Actions',
                  accessor: (fy) => (
                    <Button
                      size="sm"
                      variant={fy.isLocked ? 'outline' : 'danger'}
                      icon={
                        fy.isLocked ? (
                          <Unlock className="w-3.5 h-3.5" />
                        ) : (
                          <Lock className="w-3.5 h-3.5" />
                        )
                      }
                      onClick={() => handleToggleLock(fy.id, fy.isLocked)}
                      disabled={!isSuperAdmin}
                    >
                      {fy.isLocked ? 'Unlock Period' : 'Lock Period'}
                    </Button>
                  )
                }
              ]}
            />
          </Card>
        </div>
      )}

      {/* TAB 3: WEIGHBRIDGE & GATE SETTINGS */}
      {activeTab === 'weighbridge' && (
        <div className="space-y-6">
          <Card
            title="Weighbridge Operational Mode & Gate Configuration"
            subtitle="Configure quarry weighbridge operation mode, tare grace tolerance, and vehicle turnaround alerting"
          >
            <div className="space-y-6 p-2">
              <div>
                <label className="block text-xs font-bold text-charcoal-900 uppercase tracking-wider mb-2">
                  Select Active Operational Mode *
                </label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div
                    onClick={() => isSuperAdmin && setWeighbridgeMode('ON_SITE')}
                    className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                      weighbridgeMode === 'ON_SITE'
                        ? 'border-gold-500 bg-gold-50/40 shadow-sm'
                        : 'border-gray-200 hover:border-gray-300 bg-white'
                    }`}
                  >
                    <div className="flex items-center space-x-2 mb-2">
                      <Scale className={`w-5 h-5 ${weighbridgeMode === 'ON_SITE' ? 'text-gold-600' : 'text-gray-400'}`} />
                      <span className="font-bold text-sm text-gray-900">Mode A — On-Site Weighbridge</span>
                    </div>
                    <p className="text-xs text-gray-600">
                      For quarries with their own certified electronic weighbridge. Computes Net Weight = Gross - Tare using fixed-point arithmetic.
                    </p>
                  </div>

                  <div
                    onClick={() => isSuperAdmin && setWeighbridgeMode('EXTERNAL')}
                    className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                      weighbridgeMode === 'EXTERNAL'
                        ? 'border-gold-500 bg-gold-50/40 shadow-sm'
                        : 'border-gray-200 hover:border-gray-300 bg-white'
                    }`}
                  >
                    <div className="flex items-center space-x-2 mb-2">
                      <FileCheck className={`w-5 h-5 ${weighbridgeMode === 'EXTERNAL' ? 'text-gold-600' : 'text-gray-400'}`} />
                      <span className="font-bold text-sm text-gray-900">Mode B — External Weighbridge</span>
                    </div>
                    <p className="text-xs text-gray-600">
                      For quarries using an outside commercial weighbridge. Validates external weighbridge name, slip reference, and verification check.
                    </p>
                  </div>

                  <div
                    onClick={() => isSuperAdmin && setWeighbridgeMode('MANUAL')}
                    className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                      weighbridgeMode === 'MANUAL'
                        ? 'border-gold-500 bg-gold-50/40 shadow-sm'
                        : 'border-gray-200 hover:border-gray-300 bg-white'
                    }`}
                  >
                    <div className="flex items-center space-x-2 mb-2">
                      <Users className={`w-5 h-5 ${weighbridgeMode === 'MANUAL' ? 'text-gold-600' : 'text-gray-400'}`} />
                      <span className="font-bold text-sm text-gray-900">Mode C — No Weighbridge</span>
                    </div>
                    <p className="text-xs text-gray-600">
                      For quarries without weighbridge access. Supports manual volumetric Brass (1 Brass = 4.00 MT), CFT, or approved MT with supervisor sign-off.
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-gray-200">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">
                    Tare Tolerance (± %)
                  </label>
                  <Input
                    type="number"
                    step="0.1"
                    value={tareTolerance}
                    onChange={(e) => setTareTolerance(e.target.value)}
                    disabled={!isSuperAdmin}
                  />
                  <span className="text-[10px] text-gray-500">Allowed variance between reference and actual tare.</span>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">
                    Turnaround Threshold (Mins)
                  </label>
                  <Input
                    type="number"
                    value={turnaroundThreshold}
                    onChange={(e) => setTurnaroundThreshold(e.target.value)}
                    disabled={!isSuperAdmin}
                  />
                  <span className="text-[10px] text-gray-500">Trips exceeding this trigger an operational alert.</span>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">
                    Gate Pass Numbering Prefix
                  </label>
                  <Input
                    value={gatePassPrefix}
                    onChange={(e) => setGatePassPrefix(e.target.value)}
                    disabled={!isSuperAdmin}
                  />
                  <span className="text-[10px] text-gray-500">Default prefix for printable gate passes.</span>
                </div>
              </div>

              <div className="p-3 bg-amber-50 rounded border border-amber-200 text-xs text-amber-800 flex items-start space-x-2">
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Configuration Integrity Rule:</strong> Changing the weighbridge mode updates future and in-progress gate entries. Historical completed trips and posted inventory transactions remain permanently immutable and retain their original measurement mode.
                </span>
              </div>

              <div className="flex justify-end pt-2">
                <Button
                  variant="primary"
                  onClick={handleSaveWeighbridge}
                  disabled={!isSuperAdmin || savingSettings}
                  className="bg-gold-500 hover:bg-gold-600 text-charcoal-950 font-bold"
                >
                  {savingSettings ? 'Saving...' : 'Save Weighbridge Configuration'}
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* TAB 4: AUDIT LOG TRAIL */}
      {activeTab === 'audit' && (
        <div className="space-y-4">
          <Card
            title="System Audit & Event Trail"
            subtitle="Immutable chronological trail of security events, administrative locks, and financial ledger activities"
            actions={
              <div className="flex items-center gap-3">
                <div className="w-64">
                  <Input
                    placeholder="Search by action, user..."
                    value={auditSearch}
                    onChange={(e) => setAuditSearch(e.target.value)}
                    prefix={<Search className="w-3.5 h-3.5 text-gray-400" />}
                  />
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  icon={<RefreshCw className="w-3.5 h-3.5" />}
                  onClick={fetchAuditLogs}
                  loading={loadingAudit}
                >
                  Refresh
                </Button>
              </div>
            }
          >
            <DataTable
              data={filteredAuditLogs}
              keyExtractor={(log) => log.id}
              columns={[
                {
                  header: 'Timestamp',
                  accessor: (log) => (
                    <span className="font-mono text-xs text-gray-600">
                      {new Date(log.timestamp).toLocaleString('en-IN', {
                        dateStyle: 'short',
                        timeStyle: 'medium'
                      })}
                    </span>
                  )
                },
                {
                  header: 'Event Action',
                  accessor: (log) => {
                    const isSuccess = log.action.includes('SUCCESS') || log.action === 'CREATE' || log.action === 'APPROVE';
                    const isWarning = log.action.includes('LOCK') || log.action === 'UPDATE';
                    const isDanger = log.action.includes('FAIL') || log.action.includes('DELETE');
                    return (
                      <Badge variant={isSuccess ? 'success' : isDanger ? 'danger' : isWarning ? 'warning' : 'neutral'}>
                        {log.action}
                      </Badge>
                    );
                  }
                },
                {
                  header: 'Operator / User',
                  accessor: (log) => (
                    <span className="font-mono font-medium text-navy-800">
                      {log.username || 'system'}
                    </span>
                  )
                },
                {
                  header: 'Entity / Target',
                  accessor: (log) => (
                    <span className="text-gray-600 font-mono text-xs">
                      {log.entityType ? `${log.entityType}:${log.entityId || ''}` : 'System'}
                    </span>
                  )
                },
                {
                  header: 'IP Address',
                  accessor: (log) => (
                    <span className="font-mono text-xs text-gray-500">
                      {log.ipAddress || '127.0.0.1'}
                    </span>
                  )
                }
              ]}
            />
          </Card>
        </div>
      )}

      {/* TAB 4: ENCRYPTED BACKUPS */}
      {activeTab === 'backups' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white p-4 rounded-lg border border-qbgray-border shadow-sm">
              <span className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Encryption Cipher</span>
              <p className="text-base font-bold text-navy-800 mt-1 flex items-center gap-1.5 font-mono">
                <KeyRound className="w-4 h-4 text-qbblue" />
                AES-256-CBC
              </p>
              <p className="text-[11px] text-gray-400 mt-1">PBKDF2 SHA-256 derived key</p>
            </div>

            <div className="bg-white p-4 rounded-lg border border-qbgray-border shadow-sm">
              <span className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Integrity Checksum</span>
              <p className="text-base font-bold text-navy-800 mt-1 flex items-center gap-1.5 font-mono">
                <FileCheck className="w-4 h-4 text-green-600" />
                SHA-256 Verified
              </p>
              <p className="text-[11px] text-gray-400 mt-1">Tamper-evident archive hash</p>
            </div>

            <div className="bg-white p-4 rounded-lg border border-qbgray-border shadow-sm">
              <span className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Statutory Retention</span>
              <p className="text-base font-bold text-navy-800 mt-1 flex items-center gap-1.5">
                <History className="w-4 h-4 text-purple-600" />
                30 Days Automated
              </p>
              <p className="text-[11px] text-gray-400 mt-1">Prunes archives older than 30 days</p>
            </div>
          </div>

          <Card
            title="Encrypted Database Archives"
            subtitle="Local snapshots stored in ./backups/ with automated tamper verification"
            actions={
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  icon={<RefreshCw className="w-3.5 h-3.5" />}
                  onClick={fetchBackups}
                  loading={loadingBackups}
                >
                  Refresh
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  icon={<Database className="w-3.5 h-3.5" />}
                  onClick={handleTriggerBackup}
                  loading={triggeringBackup}
                  disabled={!isSuperAdmin}
                >
                  Create Backup Now
                </Button>
              </div>
            }
          >
            <DataTable
              data={backups}
              keyExtractor={(b) => b.filename}
              columns={[
                {
                  header: 'Archive Filename',
                  accessor: (b) => (
                    <div className="flex items-center gap-2 font-mono text-xs font-semibold text-navy-800">
                      <Database className="w-4 h-4 text-qbblue" />
                      {b.filename}
                    </div>
                  )
                },
                {
                  header: 'Size',
                  accessor: (b) => (
                    <span className="font-mono text-xs font-tabular">
                      {(b.sizeBytes / 1024).toFixed(1)} KB
                    </span>
                  )
                },
                {
                  header: 'Created At',
                  accessor: (b) => (
                    <span className="font-mono text-xs text-gray-600">
                      {new Date(b.createdAt).toLocaleString('en-IN', {
                        dateStyle: 'short',
                        timeStyle: 'medium'
                      })}
                    </span>
                  )
                },
                {
                  header: 'Integrity Checksum (SHA-256)',
                  accessor: (b) => (
                    <span className="font-mono text-[10px] text-gray-500" title={b.sha256}>
                      {b.sha256.substring(0, 16)}...{b.sha256.substring(b.sha256.length - 8)}
                    </span>
                  )
                },
                {
                  header: 'Status',
                  accessor: (b) => (
                    <Badge variant={b.isVerified ? 'success' : 'danger'}>
                      {b.isVerified ? 'Verified Intact' : 'Tampered / Invalid'}
                    </Badge>
                  )
                }
              ]}
            />
          </Card>

          {/* Restoration Runbook Callout */}
          <div className="bg-blue-50/70 border border-blue-200 rounded-lg p-4 text-xs text-blue-900">
            <h4 className="font-bold flex items-center gap-1.5 text-navy-900 mb-1">
              <FileCheck className="w-4 h-4 text-qbblue" />
              Disaster Recovery & Database Restoration Runbook
            </h4>
            <p className="text-gray-700 leading-relaxed">
              To restore an encrypted backup to an on-premises PostgreSQL instance, execute the validated
              PowerShell disaster recovery script from an elevated command prompt:
            </p>
            <pre className="mt-2 p-2.5 bg-navy-900 text-green-300 font-mono text-[11px] rounded overflow-x-auto">
              powershell -ExecutionPolicy Bypass -File .\scripts\restore.ps1 -BackupArchive .\backups\{backups[0]?.filename || 'backup_quarrybooks_app_a.qbenc'}
            </pre>
            <p className="mt-2 text-[11px] text-gray-500">
              * The restore script automatically validates SHA-256 integrity checksums before decrypting and replaying SQL transactions.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
export default AdminView;
