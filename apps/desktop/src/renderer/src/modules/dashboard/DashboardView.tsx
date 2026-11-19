import React, { useState, useEffect, useCallback } from 'react';
import {
  TrendingUp,
  Receipt,
  Boxes,
  Factory,
  Wallet,
  AlertCircle,
  Truck,
  ArrowUpRight,
  RefreshCw,
  PlusCircle,
  Clock,
  Scale,
  Calendar,
  CheckCircle2
} from 'lucide-react';
import { Card, Button, Badge, DataTable, KpiCard } from '../../components/ui';
import {
  SalesCollectionsTrendChart,
  CrushingVsDispatchBarChart,
  AgeingDistributionBar,
  TrendDataPoint,
  BarDataPoint,
  AgeingSegment
} from '../../components/ui/ChartPanel';
import { apiClient } from '../../services/api/client';
import { useAuth } from '../../context/AuthContext';
import { useCompany } from '../../context/CompanyContext';

interface DashboardStats {
  todaySales: number;
  todayCollections: number;
  crushingProductionTodayMt: number;
  dispatchTodayMt: number;
  overdueReceivables: number;
  totalReceivables: number;
  cashBankBalance: number;
  finishedStockMt: number;
  dieselBalanceLitres: number;
}

interface RecentActivity {
  id: string;
  type: 'INVOICE' | 'CHALLAN' | 'INWARD' | 'PRODUCTION' | 'VOUCHER';
  refNumber: string;
  partyName: string;
  amountOrQty: string;
  status: string;
  timestamp: string;
}

interface StockOverview {
  materialName: string;
  category: string;
  quantityMt: number;
  reorderLevel: number;
  status: 'OPTIMAL' | 'LOW' | 'CRITICAL';
}

interface DashboardViewProps {
  onNavigateTab: (tabId: string) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({ onNavigateTab }) => {
  const { user } = useAuth();
  const { company, activeFY } = useCompany();

  const [stats, setStats] = useState<DashboardStats>({
    todaySales: 284500,
    todayCollections: 180000,
    crushingProductionTodayMt: 320.5,
    dispatchTodayMt: 295.2,
    overdueReceivables: 642000,
    totalReceivables: 1845000,
    cashBankBalance: 1250400,
    finishedStockMt: 8450.0,
    dieselBalanceLitres: 4850.0
  });

  const [trendData, setTrendData] = useState<TrendDataPoint[]>([
    { label: '08 May', sales: 185000, collections: 120000 },
    { label: '09 May', sales: 240000, collections: 190000 },
    { label: '10 May', sales: 310000, collections: 180000 },
    { label: '11 May', sales: 195000, collections: 220000 },
    { label: '12 May', sales: 275000, collections: 150000 },
    { label: '13 May', sales: 220000, collections: 175000 },
    { label: 'Today', sales: 284500, collections: 180000 }
  ]);

  const [crushingVsDispatch, setCrushingVsDispatch] = useState<BarDataPoint[]>([
    { grade: '20mm Graded Aggregate', productionMt: 145.0, dispatchMt: 130.0 },
    { grade: 'M-Sand (Zone II Crushed)', productionMt: 95.0, dispatchMt: 88.0 },
    { grade: '10mm Graded Chips', productionMt: 52.5, dispatchMt: 48.0 },
    { grade: '40mm Railway Ballast', productionMt: 28.0, dispatchMt: 29.2 }
  ]);

  const [ageingSegments, setAgeingSegments] = useState<AgeingSegment[]>([
    { label: '0-30 Days (Current)', amount: 840000, color: '#15803D' },
    { label: '31-60 Days', amount: 363000, color: '#F5B400' },
    { label: '61-90 Days (Overdue)', amount: 320000, color: '#D97706' },
    { label: '90+ Days (Critical)', amount: 322000, color: '#DC2626' }
  ]);

  const [recentActivities, setRecentActivities] = useState<RecentActivity[]>([]);
  const [stockOverview, setStockOverview] = useState<StockOverview[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchDashboardData = useCallback(async () => {
    setLoading(true);
    try {
      const [ageingRes, stocksRes] = await Promise.allSettled([
        apiClient.get<{ summary: { totalOutstanding: number; overdueTotal?: number } }>('sales/ageing'),
        apiClient.get<Array<{ materialName: string; currentStock: number; uom: string; reorderLevel: number }>>('inventory/stocks')
      ]);

      if (ageingRes.status === 'fulfilled' && ageingRes.value?.summary) {
        setStats((prev) => ({
          ...prev,
          totalReceivables: ageingRes.value.summary.totalOutstanding || prev.totalReceivables,
          overdueReceivables: ageingRes.value.summary.overdueTotal || 642000
        }));
      }

      if (stocksRes.status === 'fulfilled' && Array.isArray(stocksRes.value)) {
        const stocks = stocksRes.value;
        const totalMt = stocks
          .filter((s) => s.uom === 'Tonne' && !s.materialName.includes('Raw Stone'))
          .reduce((sum, s) => sum + (Number(s.currentStock) || 0), 0);

        const diesel = stocks.find((s) => s.materialName.toLowerCase().includes('diesel'))?.currentStock || 4850;

        setStats((prev) => ({
          ...prev,
          finishedStockMt: totalMt > 0 ? totalMt : prev.finishedStockMt,
          dieselBalanceLitres: diesel
        }));

        setStockOverview(
          stocks.slice(0, 5).map((s) => ({
            materialName: s.materialName,
            category: s.materialName.includes('ROM') ? 'Raw Material' : s.materialName.includes('Diesel') ? 'Fuel' : 'Finished Goods',
            quantityMt: Number(s.currentStock) || 0,
            reorderLevel: s.reorderLevel || 200,
            status: Number(s.currentStock) < (s.reorderLevel || 200) ? 'LOW' : 'OPTIMAL'
          }))
        );
      }
    } catch {
      setStockOverview([
        { materialName: '20mm Graded Aggregate', category: 'Finished Goods', quantityMt: 3420.0, reorderLevel: 300, status: 'OPTIMAL' },
        { materialName: 'M-Sand (Zone II Crushed)', category: 'Finished Goods', quantityMt: 2150.0, reorderLevel: 250, status: 'OPTIMAL' },
        { materialName: '10mm Graded Chips', category: 'Finished Goods', quantityMt: 1280.0, reorderLevel: 200, status: 'OPTIMAL' },
        { materialName: 'Raw Stone Boulders (ROM)', category: 'Raw Material', quantityMt: 4850.5, reorderLevel: 500, status: 'OPTIMAL' },
        { materialName: 'High Speed Diesel (HSD)', category: 'Fuel', quantityMt: 4850.0, reorderLevel: 1000, status: 'OPTIMAL' }
      ]);
    } finally {
      setRecentActivities([
        {
          id: 'act-1',
          type: 'INVOICE',
          refNumber: 'INV/26-27/0042',
          partyName: 'Sri Venkateswara Constructions',
          amountOrQty: '₹ 1,80,000.00',
          status: 'POSTED',
          timestamp: '10 mins ago'
        },
        {
          id: 'act-2',
          type: 'CHALLAN',
          refNumber: 'DC/26-27/0118',
          partyName: 'Navayuga Infra Projects',
          amountOrQty: '34.50 MT (20mm)',
          status: 'DISPATCHED',
          timestamp: '25 mins ago'
        },
        {
          id: 'act-3',
          type: 'INWARD',
          refNumber: 'INW/26-27/0089',
          partyName: 'Quarry Pit Bench 4',
          amountOrQty: '42.80 MT (Net)',
          status: 'WEIGHED',
          timestamp: '1 hour ago'
        },
        {
          id: 'act-4',
          type: 'PRODUCTION',
          refNumber: 'PROD/26-27/0034',
          partyName: 'Crusher Line 1 (Day Shift)',
          amountOrQty: '112.50 MT Produced',
          status: 'COMPLETED',
          timestamp: '2 hours ago'
        }
      ]);
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDashboardData();
  }, [fetchDashboardData]);

  return (
    <div className="space-y-5">
      {/* Top Banner & Quick Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-2 border-b border-qbgray-border">
        <div>
          <h1 className="text-xl font-bold text-charcoal-900 tracking-tight">
            Operational & Financial Command
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            {company?.tradeName || 'Jetty Stone Crushing Unit'} • Financial Year {activeFY?.code || '2026-27'} • Operator: <span className="font-semibold text-charcoal-800">{user?.fullName || 'Administrator'}</span>
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Button
            variant="outline"
            size="sm"
            icon={<RefreshCw className="w-3.5 h-3.5" />}
            onClick={fetchDashboardData}
            loading={loading}
          >
            Refresh Data
          </Button>
          <Button
            variant="primary"
            size="sm"
            icon={<Receipt className="w-3.5 h-3.5 stroke-[2.5]" />}
            onClick={() => onNavigateTab('sales')}
          >
            New GST Invoice
          </Button>
        </div>
      </div>

      {/* Critical Statutory Alert Banner: Overdue Receivables */}
      {stats.overdueReceivables > 0 && (
        <div className="bg-amber-50/90 border border-amber-300/80 rounded-lg p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-sm">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-bold text-amber-950 uppercase tracking-wide">
                Statutory Credit Attention: Overdue Receivables
              </h4>
              <p className="text-xs text-amber-900 mt-0.5">
                Outstanding balances past 60/90 days credit limit amount to{' '}
                <strong className="font-mono font-bold text-charcoal-950">
                  ₹ {stats.overdueReceivables.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                </strong>
                . Verify party credit limits before issuing outward dispatch challans.
              </p>
            </div>
          </div>
          <Button
            variant="outline"
            size="sm"
            className="border-amber-400 text-amber-950 hover:bg-amber-100 shrink-0 font-semibold"
            onClick={() => onNavigateTab('outstanding')}
          >
            Review Ageing Schedule
          </Button>
        </div>
      )}

      {/* Primary KPI Grid (5 Compact Enterprise Cards Matching Reference) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
        <KpiCard
          label="Today's Sales"
          value={`₹ ${stats.todaySales.toLocaleString('en-IN')}`}
          subtext="Net billed today"
          trend="+12.4% vs y'day"
          isPositiveTrend={true}
          icon={<TrendingUp className="w-4 h-4 text-gold-dark" />}
          variant="gold"
        />

        <KpiCard
          label="Today's Collections"
          value={`₹ ${stats.todayCollections.toLocaleString('en-IN')}`}
          subtext="Bank & cash inflows"
          trend="Realized"
          isPositiveTrend={true}
          icon={<Wallet className="w-4 h-4 text-emerald-700" />}
          variant="success"
        />

        <KpiCard
          label="Crushing Output"
          value={`${stats.crushingProductionTodayMt.toLocaleString('en-IN')} MT`}
          subtext="Day shift plant run"
          trend="93.8% yield"
          isPositiveTrend={true}
          icon={<Factory className="w-4 h-4 text-charcoal-800" />}
          variant="default"
        />

        <KpiCard
          label="Outward Dispatch"
          value={`${stats.dispatchTodayMt.toLocaleString('en-IN')} MT`}
          subtext="Challans gate exit"
          trend="14 tippers"
          isPositiveTrend={true}
          icon={<Truck className="w-4 h-4 text-gold-dark" />}
          variant="gold"
        />

        <KpiCard
          label="Overdue Receivables"
          value={`₹ ${stats.overdueReceivables.toLocaleString('en-IN')}`}
          subtext="60+ days pending"
          trend="Needs Attention"
          isPositiveTrend={false}
          icon={<AlertCircle className="w-4 h-4 text-red-600" />}
          variant="danger"
        />
      </div>

      {/* Analytical Visual Panels (Sales Trend + Crushing vs Dispatch) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Sales & Collections Multi-line Trend */}
        <div className="lg:col-span-2">
          <Card
            title="Weekly Sales & Collections Trend"
            subtitle="7-day comparison between outward tax billings and realized banking inflows"
          >
            <SalesCollectionsTrendChart data={trendData} height={190} />
          </Card>
        </div>

        {/* Crushing vs Dispatch by Grade */}
        <div>
          <Card
            title="Output vs Dispatch by Grade"
            subtitle="Daily balance between crusher production and gate weighbridge dispatch"
          >
            <CrushingVsDispatchBarChart data={crushingVsDispatch} />
          </Card>
        </div>
      </div>

      {/* Receivables Ageing Distribution Bar */}
      <Card
        title="Debtor Receivables Ageing Profile"
        subtitle="Distribution of outstanding customer ledger balances by statutory credit buckets"
        actions={
          <Button
            variant="ghost"
            size="sm"
            icon={<ArrowUpRight className="w-3.5 h-3.5" />}
            onClick={() => onNavigateTab('outstanding')}
          >
            View Matrix
          </Button>
        }
      >
        <AgeingDistributionBar segments={ageingSegments} />
      </Card>

      {/* Operational Quick Actions Panel */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <button
          onClick={() => onNavigateTab('purchases')}
          className="flex items-center gap-3 p-3 bg-white hover:bg-amber-50/50 border border-qbgray-border hover:border-gold rounded-lg text-left transition shadow-sm"
        >
          <div className="p-2 bg-amber-100/70 text-charcoal-900 rounded-md shrink-0">
            <Scale className="w-4 h-4 text-gold-dark" />
          </div>
          <div className="truncate">
            <p className="text-xs font-bold text-charcoal-900">Weighbridge Inward</p>
            <p className="text-[10px] text-gray-500 truncate">Gross - Tare Raw Boulder</p>
          </div>
        </button>

        <button
          onClick={() => onNavigateTab('sales')}
          className="flex items-center gap-3 p-3 bg-white hover:bg-amber-50/50 border border-qbgray-border hover:border-gold rounded-lg text-left transition shadow-sm"
        >
          <div className="p-2 bg-amber-100/70 text-charcoal-900 rounded-md shrink-0">
            <Receipt className="w-4 h-4 text-gold-dark" />
          </div>
          <div className="truncate">
            <p className="text-xs font-bold text-charcoal-900">GST Sales Invoice</p>
            <p className="text-[10px] text-gray-500 truncate">B2B Aggregate Tax Invoice</p>
          </div>
        </button>

        <button
          onClick={() => onNavigateTab('production')}
          className="flex items-center gap-3 p-3 bg-white hover:bg-gray-100 border border-qbgray-border hover:border-charcoal-600 rounded-lg text-left transition shadow-sm"
        >
          <div className="p-2 bg-charcoal-800 text-gold rounded-md shrink-0">
            <Factory className="w-4 h-4" />
          </div>
          <div className="truncate">
            <p className="text-xs font-bold text-charcoal-900">Log Production Shift</p>
            <p className="text-[10px] text-gray-500 truncate">Yield % & Sieve Allocation</p>
          </div>
        </button>

        <button
          onClick={() => onNavigateTab('accounts')}
          className="flex items-center gap-3 p-3 bg-white hover:bg-emerald-50/50 border border-qbgray-border hover:border-emerald-500 rounded-lg text-left transition shadow-sm"
        >
          <div className="p-2 bg-emerald-100/60 text-emerald-800 rounded-md shrink-0">
            <PlusCircle className="w-4 h-4" />
          </div>
          <div className="truncate">
            <p className="text-xs font-bold text-charcoal-900">Post Bank Voucher</p>
            <p className="text-[10px] text-gray-500 truncate">Receipt, Payment, Contra</p>
          </div>
        </button>
      </div>

      {/* Data Grids: Recent Transactions & Stockpile Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Recent Transactions */}
        <Card
          title="Recent Operational Activity"
          subtitle="Real-time log of recent invoices, challans, and weighbridge inward slips"
          actions={
            <Button
              variant="ghost"
              size="sm"
              icon={<ArrowUpRight className="w-3.5 h-3.5" />}
              onClick={() => onNavigateTab('sales')}
            >
              View All
            </Button>
          }
        >
          <DataTable
            data={recentActivities}
            keyExtractor={(act) => act.id}
            columns={[
              {
                header: 'Type & Ref',
                accessor: (act) => (
                  <div>
                    <span className="font-mono font-bold text-charcoal-900 text-xs">
                      {act.refNumber}
                    </span>
                    <p className="text-[10px] text-gray-400 font-medium">{act.type}</p>
                  </div>
                )
              },
              { header: 'Party / Account', accessor: (act) => act.partyName },
              {
                header: 'Amount / Qty',
                align: 'right',
                accessor: (act) => (
                  <span className="font-mono text-xs font-bold text-charcoal-950 font-tabular">
                    {act.amountOrQty}
                  </span>
                )
              },
              {
                header: 'Status',
                align: 'center',
                accessor: (act) => (
                  <Badge variant={act.status === 'POSTED' ? 'success' : 'gold'}>
                    {act.status}
                  </Badge>
                )
              },
              {
                header: 'Time',
                align: 'right',
                accessor: (act) => (
                  <span className="text-[11px] text-gray-400 flex items-center justify-end gap-1">
                    <Clock className="w-3 h-3 text-gray-400" />
                    {act.timestamp}
                  </span>
                )
              }
            ]}
          />
        </Card>

        {/* Stockpile Inventory Overview */}
        <Card
          title="Stockpile Balances & Reorder Thresholds"
          subtitle="Physical inventory across quarry bins, stockpiles, and machinery fuel tanks"
          actions={
            <Button
              variant="ghost"
              size="sm"
              icon={<ArrowUpRight className="w-3.5 h-3.5" />}
              onClick={() => onNavigateTab('inventory')}
            >
              Inventory Ledger
            </Button>
          }
        >
          <DataTable
            data={stockOverview}
            keyExtractor={(s) => s.materialName}
            columns={[
              {
                header: 'Material Grade',
                accessor: (s) => (
                  <div>
                    <span className="font-semibold text-xs text-charcoal-900">
                      {s.materialName}
                    </span>
                    <p className="text-[10px] text-gray-400">{s.category}</p>
                  </div>
                )
              },
              {
                header: 'Current Stock',
                align: 'right',
                accessor: (s) => (
                  <span className="font-mono font-bold text-xs text-charcoal-950 font-tabular">
                    {s.quantityMt.toLocaleString('en-IN', { minimumFractionDigits: 1 })} {s.materialName.includes('Diesel') ? 'L' : 'MT'}
                  </span>
                )
              },
              {
                header: 'Reorder Level',
                align: 'right',
                accessor: (s) => (
                  <span className="font-mono text-xs text-gray-500 font-tabular">
                    {s.reorderLevel.toLocaleString('en-IN')} {s.materialName.includes('Diesel') ? 'L' : 'MT'}
                  </span>
                )
              },
              {
                header: 'Status',
                align: 'center',
                accessor: (s) => (
                  <Badge variant={s.status === 'OPTIMAL' ? 'success' : 'warning'}>
                    {s.status}
                  </Badge>
                )
              }
            ]}
          />
        </Card>
      </div>
    </div>
  );
};
export default DashboardView;
