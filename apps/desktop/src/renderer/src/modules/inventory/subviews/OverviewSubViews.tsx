import React from 'react';
import {
  Boxes,
  Layers,
  AlertTriangle,
  TrendingUp,
  Fuel,
  Wrench,
  FileText,
  Sliders,
  CheckCircle,
  Plus,
  RefreshCw,
  Search,
  ArrowUpRight,
  Warehouse
} from 'lucide-react';
import { Card, Button, Badge, Table, KpiCard } from '../../../components/ui';
import {
  ItemMasterDto,
  FuelTankBalanceDto,
  LowStockAlertDto,
  PurchaseRequisitionDto,
  ItemClassification,
  ItemCriticality
} from '@quarrybooks/shared';

// --- SUBVIEW 1: INVENTORY DASHBOARD ---
export interface InventoryDashboardProps {
  items: ItemMasterDto[];
  fuelTanks: FuelTankBalanceDto[];
  lowStockAlerts: LowStockAlertDto[];
  requisitions: PurchaseRequisitionDto[];
  loading: boolean;
  onRefresh: () => void;
  onOpenItemModal: () => void;
  onOpenPrModal: () => void;
  onOpenFuelModal: () => void;
  onNavigateView: (viewId: string) => void;
}

export const InventoryDashboardSubView: React.FC<InventoryDashboardProps> = ({
  items,
  fuelTanks,
  lowStockAlerts,
  requisitions,
  loading,
  onRefresh,
  onOpenItemModal,
  onOpenPrModal,
  onOpenFuelModal,
  onNavigateView
}) => {
  const totalStockItems = items.length;
  const criticalSparesCount = items.filter(
    i => i.category === ItemClassification.CRUSHER_SPARE && i.criticality === ItemCriticality.VITAL
  ).length;
  const pendingPrsCount = requisitions.filter(r => r.status === 'SUBMITTED' || r.status === 'DRAFT').length;
  const totalFuelStock = fuelTanks.reduce((acc, t) => acc + (t.currentStockLitres || 0), 0);
  const activeAlertsCount = lowStockAlerts.length;

  return (
    <div className="space-y-6">
      {/* 5 KPI Ribbon */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <KpiCard
          title="Total Stock Items"
          value={totalStockItems}
          subtext="Raw stone, aggregates, spares"
          indicatorColor="gold"
          trend="+12 this month"
          isPositiveTrend={true}
        />
        <KpiCard
          title="Diesel Storage"
          value={`${totalFuelStock.toLocaleString()} L`}
          subtext="Main + Aux Tank Balances"
          indicatorColor="emerald"
          trend="Adequate Reserve"
          isPositiveTrend={true}
        />
        <KpiCard
          title="Critical Spares"
          value={criticalSparesCount}
          subtext="Crusher mantles, jaw plates"
          indicatorColor="charcoal"
          trend={criticalSparesCount > 0 ? 'Plant Alert' : 'Stocked'}
          isPositiveTrend={criticalSparesCount === 0}
        />
        <KpiCard
          title="Pending Indents"
          value={pendingPrsCount}
          subtext="Awaiting manager sign-off"
          indicatorColor="amber"
          trend="Requisitions"
          isPositiveTrend={true}
        />
        <KpiCard
          title="Stock Alerts"
          value={activeAlertsCount}
          subtext="Low stock & reorder points"
          indicatorColor="amber"
          trend={activeAlertsCount > 0 ? 'Action Required' : 'All Adequate'}
          isPositiveTrend={activeAlertsCount === 0}
        />
      </div>

      {/* Main Grid: Stores Quick Actions + Stockpile Capacity Status */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quick Actions Panel */}
        <Card className="p-5 border border-gray-200">
          <h3 className="font-bold text-gray-900 mb-3 flex items-center space-x-2">
            <Sliders className="w-5 h-5 text-gold-500" />
            <span>Stores Quick Actions</span>
          </h3>
          <div className="grid grid-cols-2 gap-2.5 text-xs">
            <Button
              variant="outline"
              onClick={onOpenPrModal}
              className="flex flex-col items-center justify-center p-3 h-20 text-center hover:bg-amber-50 border-gray-200"
            >
              <FileText className="w-5 h-5 text-gold-600 mb-1" />
              <span className="font-semibold text-gray-900">Create Indent</span>
            </Button>
            <Button
              variant="outline"
              onClick={onOpenItemModal}
              className="flex flex-col items-center justify-center p-3 h-20 text-center hover:bg-amber-50 border-gray-200"
            >
              <Plus className="w-5 h-5 text-gold-600 mb-1" />
              <span className="font-semibold text-gray-900">Add Item</span>
            </Button>
            <Button
              variant="outline"
              onClick={onOpenFuelModal}
              className="flex flex-col items-center justify-center p-3 h-20 text-center hover:bg-emerald-50 border-gray-200"
            >
              <Fuel className="w-5 h-5 text-emerald-600 mb-1" />
              <span className="font-semibold text-gray-900">Issue Fuel</span>
            </Button>
            <Button
              variant="outline"
              onClick={() => onNavigateView('stock-verification')}
              className="flex flex-col items-center justify-center p-3 h-20 text-center hover:bg-blue-50 border-gray-200"
            >
              <CheckCircle className="w-5 h-5 text-blue-600 mb-1" />
              <span className="font-semibold text-gray-900">Audit Count</span>
            </Button>
          </div>

          <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
            <span>Offline LAN Database Active</span>
            <span className="font-mono text-emerald-700 font-semibold">PostgreSQL 16</span>
          </div>
        </Card>

        {/* Bulk Diesel Storage Gauges */}
        <Card className="p-5 border border-gray-200 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-gray-900 flex items-center space-x-2">
              <Fuel className="w-5 h-5 text-emerald-600" />
              <span>Bulk Diesel Storage Farm & Dispenser Gauges</span>
            </h3>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onNavigateView('diesel-fuel')}
              className="text-xs"
            >
              View Tank Details
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {fuelTanks.map(tank => {
              const pct = Math.min(100, Math.round((tank.currentStockLitres / tank.capacityLitres) * 100));
              return (
                <div key={tank.id} className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-bold text-gray-900 text-sm">{tank.tankName}</span>
                    <Badge variant={pct > 25 ? 'emerald' : 'red'}>
                      {pct > 25 ? 'Normal Level' : 'Low Tank'}
                    </Badge>
                  </div>
                  <div className="text-xs text-gray-500 mb-2">
                    Storage Capacity: {tank.capacityLitres.toLocaleString()} L | Dip Rod: {tank.currentDipLevelMm} mm
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3.5 mb-2 overflow-hidden border border-gray-300">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        pct > 40 ? 'bg-emerald-500' : pct > 20 ? 'bg-amber-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-xs font-semibold text-gray-700">
                    <span>Current: {tank.currentStockLitres.toLocaleString()} L</span>
                    <span>{pct}% Available</span>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      {/* Stockpile Overview Summary Table */}
      <Card className="p-5 border border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-bold text-gray-900 text-base">Key Quarry Stockpile Balances</h3>
            <p className="text-xs text-gray-500">Real-time book tonnage across quarry processing bays</p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onNavigateView('stock-balances')}
            className="text-xs font-semibold"
          >
            <span>Full Balance Sheet</span>
            <ArrowUpRight className="w-3.5 h-3.5 ml-1" />
          </Button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-gray-100 text-gray-700 font-bold uppercase text-[10px] tracking-wider border-b border-gray-200">
              <tr>
                <th className="py-2.5 px-4">Item Code</th>
                <th className="py-2.5 px-4">Material Description</th>
                <th className="py-2.5 px-4">Category</th>
                <th className="py-2.5 px-4">Location</th>
                <th className="py-2.5 px-4 text-right">Current Stock</th>
                <th className="py-2.5 px-4 text-right">Reorder Point</th>
                <th className="py-2.5 px-4 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {items.slice(0, 6).map(item => (
                <tr key={item.id} className="hover:bg-amber-50/40 transition">
                  <td className="py-2.5 px-4 font-mono font-bold text-gray-900">{item.itemCode}</td>
                  <td className="py-2.5 px-4 font-semibold text-gray-800">{item.name}</td>
                  <td className="py-2.5 px-4 text-gray-600">{item.category.replace('_', ' ')}</td>
                  <td className="py-2.5 px-4 text-gray-600">{item.storageLocation}</td>
                  <td className="py-2.5 px-4 text-right font-mono font-bold text-gray-900">
                    {item.currentStock.toLocaleString()} {item.baseUom}
                  </td>
                  <td className="py-2.5 px-4 text-right font-mono text-gray-500">
                    {item.reorderPoint} {item.baseUom}
                  </td>
                  <td className="py-2.5 px-4 text-center">
                    <Badge variant={item.currentStock > item.reorderPoint ? 'emerald' : 'red'}>
                      {item.currentStock > item.reorderPoint ? 'ADEQUATE' : 'REORDER'}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

// --- SUBVIEW 2: STOCK BALANCES ---
export interface StockBalancesProps {
  items: ItemMasterDto[];
  loading: boolean;
  onRefresh: () => void;
  onNavigateView: (viewId: string) => void;
}

export const StockBalancesSubView: React.FC<StockBalancesProps> = ({
  items,
  loading,
  onRefresh,
  onNavigateView
}) => {
  const [filterCategory, setFilterCategory] = React.useState('ALL');
  const [search, setSearch] = React.useState('');

  const filtered = items.filter(item => {
    const matchesCat = filterCategory === 'ALL' || item.category === filterCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.itemCode.toLowerCase().includes(search.toLowerCase()) ||
      item.storageLocation.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const totalValuation = filtered.reduce((acc, i) => acc + i.currentStock * i.purchaseRate, 0);

  return (
    <div className="space-y-4">
      {/* Top Filter Card */}
      <Card className="p-4 border border-gray-200 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="relative w-64">
            <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Filter stockpile balances..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 text-xs bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gold-500"
            />
          </div>

          <select
            value={filterCategory}
            onChange={e => setFilterCategory(e.target.value)}
            className="text-xs border border-gray-300 rounded-md px-3 py-1.5 bg-white text-gray-700"
          >
            <option value="ALL">All Categories</option>
            <option value="RAW_MATERIAL">Raw Boulders</option>
            <option value="FINISHED_GOODS">Finished Aggregates</option>
            <option value="FUEL_LUBRICANT">Fuels & Oils</option>
            <option value="CRUSHER_SPARE">Crusher Spares</option>
            <option value="CONVEYOR_SPARE">Conveyor Spares</option>
            <option value="WORKSHOP_STORES">General Stores</option>
          </select>
        </div>

        <div className="flex items-center gap-4 text-xs">
          <span className="text-gray-500">
            Total Valuation: <strong className="text-charcoal-900 font-mono">₹{totalValuation.toLocaleString('en-IN')}</strong>
          </span>
          <Button variant="outline" size="sm" onClick={onRefresh} className="text-xs">
            <RefreshCw className={`w-3.5 h-3.5 mr-1 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
        </div>
      </Card>

      {/* Stock Balances Data Table */}
      <Card className="border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-charcoal-900 text-white font-bold uppercase text-[10px] tracking-wider">
              <tr>
                <th className="py-3 px-4">Item Code</th>
                <th className="py-3 px-4">Item Description</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Storage Bay</th>
                <th className="py-3 px-4 text-right">Book Stock</th>
                <th className="py-3 px-4 text-right">Rate (₹)</th>
                <th className="py-3 px-4 text-right">Total Value (₹)</th>
                <th className="py-3 px-4 text-center">Stock Health</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-gray-500">
                    <Warehouse className="w-8 h-8 mx-auto text-gray-300 mb-2" />
                    <p className="font-semibold">No stock balances match your filter criteria.</p>
                  </td>
                </tr>
              ) : (
                filtered.map(item => {
                  const val = item.currentStock * item.purchaseRate;
                  const isLow = item.currentStock <= item.reorderPoint;
                  return (
                    <tr key={item.id} className="hover:bg-amber-50/50 transition">
                      <td className="py-2.5 px-4 font-mono font-bold text-gray-900">{item.itemCode}</td>
                      <td className="py-2.5 px-4 font-medium text-gray-800">{item.name}</td>
                      <td className="py-2.5 px-4 text-gray-600">{item.category.replace('_', ' ')}</td>
                      <td className="py-2.5 px-4 text-gray-600">{item.storageLocation}</td>
                      <td className="py-2.5 px-4 text-right font-mono font-bold text-gray-900">
                        {item.currentStock.toLocaleString()} {item.baseUom}
                      </td>
                      <td className="py-2.5 px-4 text-right font-mono text-gray-600">
                        ₹{item.purchaseRate.toLocaleString('en-IN')}
                      </td>
                      <td className="py-2.5 px-4 text-right font-mono font-bold text-gray-900">
                        ₹{val.toLocaleString('en-IN')}
                      </td>
                      <td className="py-2.5 px-4 text-center">
                        <Badge variant={isLow ? 'red' : 'emerald'}>
                          {isLow ? 'BELOW REORDER' : 'HEALTHY'}
                        </Badge>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

// --- SUBVIEW 3: LOW STOCK ALERTS ---
export interface LowStockAlertsProps {
  alerts: LowStockAlertDto[];
  loading: boolean;
  onRefresh: () => void;
  onOpenPrModal: (itemId?: string) => void;
}

export const LowStockAlertsSubView: React.FC<LowStockAlertsProps> = ({
  alerts,
  loading,
  onRefresh,
  onOpenPrModal
}) => {
  return (
    <div className="space-y-4">
      {/* Alert Header Summary */}
      <div className="p-4 bg-amber-50/70 border border-amber-200 rounded-lg flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <AlertTriangle className="w-6 h-6 text-amber-600 shrink-0" />
          <div>
            <h3 className="font-bold text-amber-900 text-sm">Active Low-Stock & Reorder Deficiencies</h3>
            <p className="text-xs text-amber-700">
              Items whose physical stock has breached configured minimum or reorder thresholds.
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Badge variant="red" className="font-bold font-mono">
            {alerts.length} Items Require Action
          </Badge>
          <Button variant="outline" size="sm" onClick={onRefresh} className="text-xs">
            <RefreshCw className={`w-3.5 h-3.5 mr-1 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
        </div>
      </div>

      {/* Alerts Table */}
      <Card className="border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-charcoal-900 text-white font-bold uppercase text-[10px] tracking-wider">
              <tr>
                <th className="py-3 px-4">Item Code</th>
                <th className="py-3 px-4">Description</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4 text-right">Available Stock</th>
                <th className="py-3 px-4 text-right">Reorder Threshold</th>
                <th className="py-3 px-4 text-right">Shortage Deficit</th>
                <th className="py-3 px-4 text-center">Urgency</th>
                <th className="py-3 px-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {alerts.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-gray-500">
                    <CheckCircle className="w-8 h-8 mx-auto text-emerald-500 mb-2" />
                    <p className="font-semibold text-gray-800">All inventory items are currently at adequate levels.</p>
                    <p className="text-xs text-gray-400 mt-0.5">No critical shortages or low stock alerts detected.</p>
                  </td>
                </tr>
              ) : (
                alerts.map(alert => (
                  <tr key={alert.id} className="hover:bg-amber-50/40 transition">
                    <td className="py-2.5 px-4 font-mono font-bold text-gray-900">{alert.itemCode}</td>
                    <td className="py-2.5 px-4 font-semibold text-gray-800">{alert.itemName}</td>
                    <td className="py-2.5 px-4 text-gray-600">{alert.category.replace('_', ' ')}</td>
                    <td className="py-2.5 px-4 text-right font-mono font-bold text-red-600">
                      {alert.currentStock} {alert.uom}
                    </td>
                    <td className="py-2.5 px-4 text-right font-mono text-gray-500">
                      {alert.reorderPoint} {alert.uom}
                    </td>
                    <td className="py-2.5 px-4 text-right font-mono font-bold text-amber-700">
                      -{alert.shortageQuantity} {alert.uom}
                    </td>
                    <td className="py-2.5 px-4 text-center">
                      <Badge
                        variant={
                          alert.alertLevel === 'CRITICAL' || alert.alertLevel === 'OUT_OF_STOCK'
                            ? 'red'
                            : 'amber'
                        }
                      >
                        {alert.alertLevel}
                      </Badge>
                    </td>
                    <td className="py-2.5 px-4 text-center">
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() => onOpenPrModal(alert.itemId)}
                        className="text-[11px] font-bold py-1 px-2.5 bg-gold-500 hover:bg-gold-600 text-charcoal-950"
                      >
                        <Plus className="w-3 h-3 mr-1" />
                        Create Indent
                      </Button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};
