import React, { useState, useEffect, useCallback } from 'react';
import {
  Boxes,
  Layers,
  FileText,
  ShoppingCart,
  Truck,
  ArrowDownLeft,
  ArrowUpRight,
  RotateCcw,
  ArrowLeftRight,
  Warehouse,
  Fuel,
  Wrench,
  ClipboardCheck,
  AlertTriangle,
  TrendingUp,
  FileSpreadsheet,
  Settings,
  Plus,
  Search,
  RefreshCw,
  Check,
  CheckCircle2,
  Printer,
  Sliders,
  Eye,
  Building2,
  CheckCircle
} from 'lucide-react';
import { Card, Button, Badge, Tabs, Input, Select, Modal, KpiCard } from '../../components/ui';
import { apiClient } from '../../services/api/client';
import { useAuth } from '../../context/AuthContext';
import { useCompany } from '../../context/CompanyContext';
import {
  ItemClassification,
  ItemCriticality,
  ValuationMethod,
  RequisitionStatus,
  PoStatus,
  GrnStatus,
  IssueStatus,
  StockTransferStatus,
  StockAlertLevel,
  ItemMasterDto,
  EquipmentAssetDto,
  PurchaseRequisitionDto,
  PurchaseOrderDto,
  GoodsReceiptNoteDto,
  MaterialIssueNoteDto,
  MaterialReturnNoteDto,
  PurchaseReturnNoteDto,
  StockTransferNoteDto,
  DieselDispenseLogDto,
  FuelTankBalanceDto,
  StockVerificationCountDto,
  LowStockAlertDto
} from '@quarrybooks/shared';

export const InventoryView: React.FC = () => {
  const { user } = useAuth();
  const { company } = useCompany();
  const companyId = company?.id || '50000000-0000-0000-0000-000000000001';

  // 19 Module Navigation Tabs
  const [activeTab, setActiveTab] = useState<string>('overview');

  // Shared Data States
  const [items, setItems] = useState<ItemMasterDto[]>([]);
  const [equipment, setEquipment] = useState<EquipmentAssetDto[]>([]);
  const [requisitions, setRequisitions] = useState<PurchaseRequisitionDto[]>([]);
  const [purchaseOrders, setPurchaseOrders] = useState<PurchaseOrderDto[]>([]);
  const [goodsReceipts, setGoodsReceipts] = useState<GoodsReceiptNoteDto[]>([]);
  const [materialIssues, setMaterialIssues] = useState<MaterialIssueNoteDto[]>([]);
  const [materialReturns, setMaterialReturns] = useState<MaterialReturnNoteDto[]>([]);
  const [purchaseReturns, setPurchaseReturns] = useState<PurchaseReturnNoteDto[]>([]);
  const [stockTransfers, setStockTransfers] = useState<StockTransferNoteDto[]>([]);
  const [fuelTanks, setFuelTanks] = useState<FuelTankBalanceDto[]>([]);
  const [dieselLogs, setDieselLogs] = useState<DieselDispenseLogDto[]>([]);
  const [stockCounts, setStockCounts] = useState<StockVerificationCountDto[]>([]);
  const [lowStockAlerts, setLowStockAlerts] = useState<LowStockAlertDto[]>([]);
  const [loading, setLoading] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Search & Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('ALL');

  // Modals
  const [showItemModal, setShowItemModal] = useState(false);
  const [showPrModal, setShowPrModal] = useState(false);
  const [showPoModal, setShowPoModal] = useState(false);
  const [showGrnModal, setShowGrnModal] = useState(false);
  const [showMinModal, setShowMinModal] = useState(false);
  const [showReturnModal, setShowReturnModal] = useState(false);
  const [showTransferModal, setShowTransferModal] = useState(false);
  const [showFuelModal, setShowFuelModal] = useState(false);
  const [showCountModal, setShowCountModal] = useState(false);

  // Form States - Item
  const [newItemCode, setNewItemCode] = useState('');
  const [newItemName, setNewItemName] = useState('');
  const [newItemCategory, setNewItemCategory] = useState<ItemClassification>(ItemClassification.CRUSHER_SPARE);
  const [newItemUom, setNewItemUom] = useState('PIECE');
  const [newItemRate, setNewItemRate] = useState('1500');
  const [newItemMinStock, setNewItemMinStock] = useState('2');
  const [newItemReorderPoint, setNewItemReorderPoint] = useState('5');
  const [newItemLocation, setNewItemLocation] = useState('Central Warehouse');
  const [newItemCriticality, setNewItemCriticality] = useState<ItemCriticality>(ItemCriticality.VITAL);

  // Form States - PR
  const [prDept, setPrDept] = useState('Crushing Operations');
  const [prCostCenter, setPrCostCenter] = useState('Primary Crushing');
  const [prRequiredDate, setPrRequiredDate] = useState(new Date(Date.now() + 86400000 * 5).toISOString().split('T')[0]);
  const [prPriority, setPrPriority] = useState<'LOW' | 'MEDIUM' | 'HIGH' | 'EMERGENCY'>('HIGH');
  const [prJustification, setPrJustification] = useState('Critical wear replacement to maintain target throughput');
  const [prItemId, setPrItemId] = useState('');
  const [prItemQty, setPrItemQty] = useState('1');

  // Form States - Fuel
  const [fuelTankId, setFuelTankId] = useState('tank-01');
  const [fuelVehicle, setFuelVehicle] = useState('AP39TG8899');
  const [fuelEqId, setFuelEqId] = useState('eq-03');
  const [fuelOperator, setFuelOperator] = useState('K. Rambabu');
  const [fuelLitres, setFuelLitres] = useState('150');
  const [fuelHourMeter, setFuelHourMeter] = useState('6132');

  // Form States - Physical Count
  const [countLocation, setCountLocation] = useState('Central Warehouse');
  const [countItemId, setCountItemId] = useState('');
  const [countPhysicalQty, setCountPhysicalQty] = useState('10');
  const [countReason, setCountReason] = useState('Periodic physical reconciliation');

  // --- API DATA FETCHING ---
  const fetchInventoryData = useCallback(async () => {
    setLoading(true);
    try {
      const [
        itemsRes,
        eqRes,
        prsRes,
        posRes,
        grnsRes,
        minsRes,
        returnsRes,
        pReturnsRes,
        transfersRes,
        tanksRes,
        dieselRes,
        countsRes,
        alertsRes
      ] = await Promise.all([
        apiClient.get<ItemMasterDto[]>('procurement/items', { params: { companyId } }).catch(() => []),
        apiClient.get<EquipmentAssetDto[]>('procurement/equipment', { params: { companyId } }).catch(() => []),
        apiClient.get<PurchaseRequisitionDto[]>('procurement/requisitions', { params: { companyId } }).catch(() => []),
        apiClient.get<PurchaseOrderDto[]>('procurement/purchase-orders', { params: { companyId } }).catch(() => []),
        apiClient.get<GoodsReceiptNoteDto[]>('procurement/grns', { params: { companyId } }).catch(() => []),
        apiClient.get<MaterialIssueNoteDto[]>('procurement/issues', { params: { companyId } }).catch(() => []),
        apiClient.get<MaterialReturnNoteDto[]>('procurement/returns/material', { params: { companyId } }).catch(() => []),
        apiClient.get<PurchaseReturnNoteDto[]>('procurement/returns/purchase', { params: { companyId } }).catch(() => []),
        apiClient.get<StockTransferNoteDto[]>('procurement/transfers', { params: { companyId } }).catch(() => []),
        apiClient.get<FuelTankBalanceDto[]>('procurement/fuel/tanks').catch(() => []),
        apiClient.get<DieselDispenseLogDto[]>('procurement/fuel/dispense-logs', { params: { companyId } }).catch(() => []),
        apiClient.get<StockVerificationCountDto[]>('procurement/stock-counts', { params: { companyId } }).catch(() => []),
        apiClient.get<LowStockAlertDto[]>('procurement/alerts', { params: { companyId } }).catch(() => [])
      ]);

      setItems(itemsRes);
      setEquipment(eqRes);
      setRequisitions(prsRes);
      setPurchaseOrders(posRes);
      setGoodsReceipts(grnsRes);
      setMaterialIssues(minsRes);
      setMaterialReturns(returnsRes);
      setPurchaseReturns(pReturnsRes);
      setStockTransfers(transfersRes);
      setFuelTanks(tanksRes);
      setDieselLogs(dieselRes);
      setStockCounts(countsRes);
      setLowStockAlerts(alertsRes);

      if (itemsRes.length > 0 && !prItemId) setPrItemId(itemsRes[0].id);
      if (itemsRes.length > 0 && !countItemId) setCountItemId(itemsRes[0].id);
    } catch {
      setStatusMsg({ type: 'error', text: 'Error connecting to procurement services' });
    } finally {
      setLoading(false);
    }
  }, [companyId, prItemId, countItemId]);

  useEffect(() => {
    fetchInventoryData();
  }, [fetchInventoryData]);

  // --- ACTIONS ---

  const handleCreateItem = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await apiClient.post('procurement/items', {
        companyId,
        itemCode: newItemCode,
        name: newItemName,
        category: newItemCategory,
        baseUom: newItemUom,
        purchaseRate: parseFloat(newItemRate) || 0,
        minStock: parseFloat(newItemMinStock) || 0,
        reorderPoint: parseFloat(newItemReorderPoint) || 0,
        storageLocation: newItemLocation,
        criticality: newItemCriticality
      });
      setShowItemModal(false);
      setNewItemCode('');
      setNewItemName('');
      setStatusMsg({ type: 'success', text: `Item ${newItemCode} created successfully!` });
      fetchInventoryData();
    } catch (err: any) {
      setStatusMsg({ type: 'error', text: err?.message || 'Failed to create item' });
    }
  };

  const handleCreatePr = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await apiClient.post('procurement/requisitions', {
        companyId,
        department: prDept,
        costCenter: prCostCenter,
        requiredDate: prRequiredDate,
        priority: prPriority,
        justification: prJustification,
        items: [{ itemId: prItemId, requiredQuantity: parseFloat(prItemQty) || 1 }]
      });
      setShowPrModal(false);
      setStatusMsg({ type: 'success', text: 'Material requisition submitted successfully!' });
      fetchInventoryData();
    } catch (err: any) {
      setStatusMsg({ type: 'error', text: err?.message || 'Failed to submit requisition' });
    }
  };

  const handleApprovePr = async (id: string) => {
    try {
      await apiClient.put(`procurement/requisitions/${id}/approve`, { remarks: 'Approved for procurement' });
      setStatusMsg({ type: 'success', text: 'Purchase Requisition approved!' });
      fetchInventoryData();
    } catch (err: any) {
      setStatusMsg({ type: 'error', text: err?.message || 'Approval failed' });
    }
  };

  const handleCreateDieselDispense = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await apiClient.post('procurement/fuel/dispense', {
        companyId,
        tankId: fuelTankId,
        dispenserNozzle: 'Heavy Dispenser #1',
        vehicleNumber: fuelVehicle,
        equipmentId: fuelEqId,
        driverOrOperator: fuelOperator,
        quantityLitres: parseFloat(fuelLitres) || 0,
        hourMeterReading: parseFloat(fuelHourMeter) || undefined
      });
      setShowFuelModal(false);
      setStatusMsg({ type: 'success', text: `Dispensed ${fuelLitres} L diesel recorded!` });
      fetchInventoryData();
    } catch (err: any) {
      setStatusMsg({ type: 'error', text: err?.message || 'Failed to record fuel dispense' });
    }
  };

  const handleCreateStockCount = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await apiClient.post('procurement/stock-counts', {
        companyId,
        location: countLocation,
        items: [{ itemId: countItemId, physicalQuantity: parseFloat(countPhysicalQty) || 0, reason: countReason }]
      });
      setShowCountModal(false);
      setStatusMsg({ type: 'success', text: 'Physical stock verification count submitted!' });
      fetchInventoryData();
    } catch (err: any) {
      setStatusMsg({ type: 'error', text: err?.message || 'Failed to submit stock count' });
    }
  };

  const handleApproveStockCount = async (id: string) => {
    try {
      await apiClient.put(`procurement/stock-counts/${id}/approve`, {});
      setStatusMsg({ type: 'success', text: 'Stock count approved and inventory balance updated!' });
      fetchInventoryData();
    } catch (err: any) {
      setStatusMsg({ type: 'error', text: err?.message || 'Failed to approve stock count' });
    }
  };

  // --- KPI CALCULATIONS ---
  const totalStockItems = items.length;
  const criticalSparesCount = items.filter(i => i.category === ItemClassification.CRUSHER_SPARE && i.criticality === ItemCriticality.VITAL).length;
  const pendingPrsCount = requisitions.filter(r => r.status === RequisitionStatus.SUBMITTED || r.status === RequisitionStatus.DRAFT).length;
  const totalFuelStock = fuelTanks.reduce((acc, t) => acc + (t.currentStockLitres || 0), 0);
  const activeAlertsCount = lowStockAlerts.length;

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-200 pb-4">
        <div>
          <div className="flex items-center space-x-2.5 flex-wrap gap-y-1">
            <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Quarry Inventory & Stores ERP</h1>
            <Badge variant="gold">Procurement & Stores</Badge>
            <span className="text-xs bg-gray-100 text-gray-700 font-mono px-2 py-0.5 rounded border border-gray-200">
              {totalStockItems} Registered Items
            </span>
          </div>
          <p className="text-sm text-gray-600 mt-0.5">
            End-to-end quarry material management, requisitions, purchase orders, goods receipts, machinery spares, diesel tracking, and stock ledger.
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={fetchInventoryData}
            className="flex items-center space-x-1"
          >
            <RefreshCw className={`w-4 h-4 mr-1 text-gray-600 ${loading ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowPrModal(true)}
            className="border-gold-400 bg-amber-50 hover:bg-amber-100 text-charcoal-900 font-semibold"
          >
            <Plus className="w-4 h-4 mr-1 text-gold-600" />
            <span>New Requisition</span>
          </Button>

          <Button
            variant="primary"
            size="sm"
            onClick={() => setShowItemModal(true)}
            className="bg-gold-500 hover:bg-gold-600 text-charcoal-950 font-bold flex items-center space-x-1"
          >
            <Plus className="w-4 h-4 mr-1" />
            <span>New Item</span>
          </Button>
        </div>
      </div>

      {/* Status Msg */}
      {statusMsg && (
        <div
          className={`p-4 rounded-md flex items-center justify-between text-sm ${
            statusMsg.type === 'success'
              ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
              : 'bg-red-50 text-red-800 border border-red-200'
          }`}
        >
          <div className="flex items-center space-x-2">
            {statusMsg.type === 'success' ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            ) : (
              <AlertTriangle className="w-5 h-5 text-red-600 shrink-0" />
            )}
            <span>{statusMsg.text}</span>
          </div>
          <button onClick={() => setStatusMsg(null)} className="text-xs font-semibold hover:underline">
            Dismiss
          </button>
        </div>
      )}

      {/* Enterprise KPI Ribbon */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <KpiCard
          title="Total Stock Items"
          value={totalStockItems}
          subtext="Raw, aggregates, spares"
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
          trend="Plant Shutdown Risk"
          isPositiveTrend={false}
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

      {/* 19-MODULE NAVIGATION TABS */}
      <Tabs
        tabs={[
          { id: 'overview', label: 'Overview Dashboard', icon: Boxes },
          { id: 'items', label: 'Item Master Catalog', icon: FileSpreadsheet, badge: items.length },
          { id: 'requisitions', label: 'Indents / Requisitions', icon: FileText, badge: pendingPrsCount || undefined },
          { id: 'purchase-orders', label: 'Purchase Orders (PO)', icon: ShoppingCart },
          { id: 'grn', label: 'Goods Receipts (GRN)', icon: ArrowDownLeft },
          { id: 'min', label: 'Material Issues (MIN)', icon: ArrowUpRight },
          { id: 'transfers', label: 'Stock Transfers (STN)', icon: ArrowLeftRight },
          { id: 'returns', label: 'Returns (Stores / Vendor)', icon: RotateCcw },
          { id: 'diesel', label: 'Diesel & Fuel Tanks', icon: Fuel },
          { id: 'spares', label: 'Machinery Spares', icon: Wrench },
          { id: 'verification', label: 'Stock Verification (SAN)', icon: ClipboardCheck },
          { id: 'alerts', label: 'Reorder Alerts', icon: AlertTriangle, badge: activeAlertsCount || undefined },
          { id: 'valuation', label: 'Stock Ledger & Valuation', icon: TrendingUp },
          { id: 'reports', label: 'Inventory Reports', icon: FileSpreadsheet },
          { id: 'settings', label: 'Settings & Prefixes', icon: Settings }
        ]}
        activeTab={activeTab}
        onChange={tab => setActiveTab(tab)}
      />

      {/* TAB 1: OVERVIEW DASHBOARD */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Quick Actions Panel */}
            <Card className="p-5 border border-gray-200">
              <h3 className="font-bold text-gray-900 mb-3 flex items-center space-x-2">
                <Sliders className="w-5 h-5 text-gold-500" />
                <span>Stores Quick Actions</span>
              </h3>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <Button
                  variant="outline"
                  onClick={() => setShowPrModal(true)}
                  className="flex flex-col items-center justify-center p-3 h-20 text-center hover:bg-amber-50 border-gray-200"
                >
                  <FileText className="w-5 h-5 mb-1 text-gold-600" />
                  <span className="font-semibold">Raise Requisition</span>
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setShowItemModal(true)}
                  className="flex flex-col items-center justify-center p-3 h-20 text-center hover:bg-amber-50 border-gray-200"
                >
                  <Plus className="w-5 h-5 mb-1 text-gold-600" />
                  <span className="font-semibold">Create Item</span>
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setShowFuelModal(true)}
                  className="flex flex-col items-center justify-center p-3 h-20 text-center hover:bg-amber-50 border-gray-200"
                >
                  <Fuel className="w-5 h-5 mb-1 text-emerald-600" />
                  <span className="font-semibold">Dispense Diesel</span>
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setShowCountModal(true)}
                  className="flex flex-col items-center justify-center p-3 h-20 text-center hover:bg-amber-50 border-gray-200"
                >
                  <ClipboardCheck className="w-5 h-5 mb-1 text-blue-600" />
                  <span className="font-semibold">Verify Stock</span>
                </Button>
              </div>
            </Card>

            {/* Fuel Storage Gauges */}
            <Card className="p-5 border border-gray-200 lg:col-span-2">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-gray-900 flex items-center space-x-2">
                  <Fuel className="w-5 h-5 text-gold-500" />
                  <span>Bulk Diesel Storage Status</span>
                </h3>
                <Button size="sm" variant="outline" onClick={() => setShowFuelModal(true)}>
                  + Log Dispense
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {fuelTanks.map(tank => {
                  const pct = Math.round((tank.currentStockLitres / tank.capacityLitres) * 100);
                  return (
                    <div key={tank.id} className="p-3.5 bg-gray-50 rounded-lg border border-gray-200 space-y-2">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-bold text-sm text-gray-900">{tank.tankName}</h4>
                          <p className="text-xs text-gray-500">Cap: {tank.capacityLitres.toLocaleString()} L | Dip: {tank.currentDipMm} mm</p>
                        </div>
                        <Badge variant={pct < 25 ? 'danger' : pct < 45 ? 'warning' : 'success'}>
                          {pct}% Full
                        </Badge>
                      </div>

                      <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
                        <div
                          className={`h-2.5 rounded-full ${pct < 25 ? 'bg-red-600' : pct < 45 ? 'bg-amber-500' : 'bg-emerald-600'}`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>

                      <div className="flex justify-between text-xs font-mono pt-1 text-gray-600">
                        <span>Current: <strong>{tank.currentStockLitres.toLocaleString()} L</strong></span>
                        <span>Issued Today: <strong>{tank.todayIssuesLitres} L</strong></span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>
          </div>

          {/* Critical Stock Alert Banner */}
          {lowStockAlerts.length > 0 && (
            <Card className="p-4 border-l-4 border-l-red-600 border border-gray-200 bg-red-50/40">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <AlertTriangle className="w-5 h-5 text-red-600 shrink-0" />
                  <div>
                    <h4 className="text-sm font-bold text-red-900">
                      {lowStockAlerts.length} Materials Requiring Immediate Reorder
                    </h4>
                    <p className="text-xs text-red-700 mt-0.5">
                      Items below safety thresholds: {lowStockAlerts.map(a => `${a.itemName} (${a.currentStock} ${a.uom})`).join(', ')}
                    </p>
                  </div>
                </div>
                <Button size="sm" variant="primary" onClick={() => setActiveTab('alerts')} className="bg-red-600 hover:bg-red-700 text-white font-bold">
                  Review Alerts
                </Button>
              </div>
            </Card>
          )}

          {/* Recent Inventory Transactions Table */}
          <Card className="p-5 border border-gray-200">
            <h3 className="font-bold text-gray-900 mb-3 flex items-center space-x-2">
              <Boxes className="w-5 h-5 text-gold-500" />
              <span>Current Stockpile & Stores Balances</span>
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead className="bg-[#1A1A1A] text-white uppercase font-semibold">
                  <tr>
                    <th className="p-3">Item Code</th>
                    <th className="p-3">Material Name</th>
                    <th className="p-3">Category</th>
                    <th className="p-3">Location</th>
                    <th className="p-3 text-right">Current Stock</th>
                    <th className="p-3 text-right">Reorder Point</th>
                    <th className="p-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {items.slice(0, 6).map(itm => (
                    <tr key={itm.id} className="hover:bg-gray-50">
                      <td className="p-3 font-mono font-bold text-gray-900">{itm.itemCode}</td>
                      <td className="p-3 font-semibold text-gray-800">{itm.name}</td>
                      <td className="p-3">
                        <span className="px-2 py-0.5 bg-gray-100 rounded text-[11px] font-medium text-gray-700">
                          {itm.category}
                        </span>
                      </td>
                      <td className="p-3 text-gray-600">{itm.storageLocation}</td>
                      <td className="p-3 text-right font-mono font-bold text-base text-gray-900">
                        {itm.currentStock.toLocaleString()} {itm.baseUom}
                      </td>
                      <td className="p-3 text-right font-mono text-gray-600">
                        {itm.reorderPoint} {itm.baseUom}
                      </td>
                      <td className="p-3">
                        {itm.currentStock <= 0 ? (
                          <Badge variant="danger">OUT OF STOCK</Badge>
                        ) : itm.currentStock <= itm.reorderPoint ? (
                          <Badge variant="warning">LOW STOCK</Badge>
                        ) : (
                          <Badge variant="success">ADEQUATE</Badge>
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

      {/* TAB 2: ITEM MASTER CATALOG */}
      {activeTab === 'items' && (
        <Card className="p-5 border border-gray-200 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-bold text-gray-900 flex items-center space-x-2">
                <FileSpreadsheet className="w-5 h-5 text-gold-500" />
                <span>Material & Stores Item Master ({items.length})</span>
              </h3>
              <p className="text-xs text-gray-500 mt-0.5">
                Centralized registry with duplicate code prevention, alternate UOMs, and reorder levels.
              </p>
            </div>

            <div className="flex items-center space-x-2">
              <Select
                value={categoryFilter}
                onChange={e => setCategoryFilter(e.target.value)}
                className="w-48 text-xs"
              >
                <option value="ALL">All Categories</option>
                <option value={ItemClassification.RAW_MATERIAL}>Raw Materials</option>
                <option value={ItemClassification.FINISHED_GOODS}>Finished Aggregates</option>
                <option value={ItemClassification.FUEL_LUBRICANT}>Fuels & Lubricants</option>
                <option value={ItemClassification.CRUSHER_SPARE}>Crusher & Screen Spares</option>
                <option value={ItemClassification.CONVEYOR_SPARE}>Conveyor Spares</option>
                <option value={ItemClassification.WORKSHOP_STORES}>Workshop Stores</option>
              </Select>

              <div className="relative">
                <Search className="w-4 h-4 text-gray-400 absolute left-2.5 top-2.5 pointer-events-none" />
                <Input
                  placeholder="Search code or name..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="w-60 text-xs pl-8"
                />
              </div>

              <Button size="sm" variant="primary" onClick={() => setShowItemModal(true)} className="bg-gold-500 hover:bg-gold-600 text-charcoal-950 font-bold">
                <Plus className="w-4 h-4 mr-1" />
                Add Item
              </Button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-[#1A1A1A] text-white uppercase font-semibold">
                <tr>
                  <th className="p-3">Item Code</th>
                  <th className="p-3">Item Name</th>
                  <th className="p-3">Category</th>
                  <th className="p-3">Base UOM</th>
                  <th className="p-3">Location</th>
                  <th className="p-3 text-right">Standard Rate</th>
                  <th className="p-3 text-right">Current Stock</th>
                  <th className="p-3 text-right">Min / Reorder</th>
                  <th className="p-3">Criticality</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {items
                  .filter(i => categoryFilter === 'ALL' || i.category === categoryFilter)
                  .filter(i => !searchQuery || i.name.toLowerCase().includes(searchQuery.toLowerCase()) || i.itemCode.toLowerCase().includes(searchQuery.toLowerCase()))
                  .map(itm => (
                    <tr key={itm.id} className="hover:bg-gray-50">
                      <td className="p-3 font-mono font-bold text-gray-900">{itm.itemCode}</td>
                      <td className="p-3 font-semibold text-gray-900">{itm.name}</td>
                      <td className="p-3">
                        <span className="px-2 py-0.5 bg-gray-100 text-gray-700 rounded text-[11px] font-medium">
                          {itm.category}
                        </span>
                      </td>
                      <td className="p-3 font-mono">{itm.baseUom}</td>
                      <td className="p-3 text-gray-600">{itm.storageLocation}</td>
                      <td className="p-3 text-right font-mono font-semibold">₹{itm.purchaseRate.toLocaleString()}</td>
                      <td className="p-3 text-right font-mono font-bold text-sm text-gray-900">
                        {itm.currentStock} {itm.baseUom}
                      </td>
                      <td className="p-3 text-right font-mono text-gray-500">
                        {itm.minStock} / {itm.reorderPoint}
                      </td>
                      <td className="p-3">
                        <Badge variant={itm.criticality === ItemCriticality.VITAL ? 'danger' : itm.criticality === ItemCriticality.ESSENTIAL ? 'warning' : 'neutral'}>
                          {itm.criticality}
                        </Badge>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {/* TAB 3: REQUISITIONS (PR/IND) */}
      {activeTab === 'requisitions' && (
        <Card className="p-5 border border-gray-200 space-y-4">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-base font-bold text-gray-900 flex items-center space-x-2">
                <FileText className="w-5 h-5 text-gold-500" />
                <span>Material Indents & Purchase Requisitions ({requisitions.length})</span>
              </h3>
              <p className="text-xs text-gray-500 mt-0.5">
                Departmental requests with priority, equipment linkage, and approval workflow.
              </p>
            </div>
            <Button size="sm" variant="primary" onClick={() => setShowPrModal(true)} className="bg-gold-500 hover:bg-gold-600 text-charcoal-950 font-bold">
              <Plus className="w-4 h-4 mr-1" />
              New Requisition
            </Button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-[#1A1A1A] text-white uppercase font-semibold">
                <tr>
                  <th className="p-3">PR Number</th>
                  <th className="p-3">Department</th>
                  <th className="p-3">Requested By</th>
                  <th className="p-3">Target Machine</th>
                  <th className="p-3">Priority</th>
                  <th className="p-3 text-right">Est Amount</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {requisitions.map(pr => (
                  <tr key={pr.id} className="hover:bg-gray-50">
                    <td className="p-3 font-mono font-bold text-gray-900">{pr.requisitionNumber}</td>
                    <td className="p-3 font-semibold text-gray-800">{pr.department}</td>
                    <td className="p-3 text-gray-600">{pr.requestedByUserName}</td>
                    <td className="p-3 font-medium text-gray-700">{pr.equipmentName || 'General Plant'}</td>
                    <td className="p-3">
                      <Badge variant={pr.priority === 'EMERGENCY' ? 'danger' : pr.priority === 'HIGH' ? 'warning' : 'neutral'}>
                        {pr.priority}
                      </Badge>
                    </td>
                    <td className="p-3 text-right font-mono font-bold">₹{pr.totalEstimatedAmount.toLocaleString()}</td>
                    <td className="p-3">
                      <Badge variant={pr.status === RequisitionStatus.APPROVED ? 'success' : pr.status === RequisitionStatus.SUBMITTED ? 'warning' : 'neutral'}>
                        {pr.status}
                      </Badge>
                    </td>
                    <td className="p-3">
                      {pr.status === RequisitionStatus.SUBMITTED && (
                        <Button size="sm" variant="outline" onClick={() => handleApprovePr(pr.id)} className="text-xs px-2 py-0.5 border-emerald-300 text-emerald-800 bg-emerald-50">
                          Approve PR
                        </Button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {/* TAB 9: DIESEL MANAGEMENT */}
      {activeTab === 'diesel' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-base font-bold text-gray-900 flex items-center space-x-2">
                <Fuel className="w-5 h-5 text-gold-500" />
                <span>Quarry Diesel Dispensing & Bulk Storage</span>
              </h3>
              <p className="text-xs text-gray-500 mt-0.5">
                Bulk storage tank dip levels, equipment fuel dispensing, and consumption variance detection.
              </p>
            </div>
            <Button size="sm" variant="primary" onClick={() => setShowFuelModal(true)} className="bg-gold-500 hover:bg-gold-600 text-charcoal-950 font-bold">
              <Plus className="w-4 h-4 mr-1" />
              Log Diesel Issue
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {fuelTanks.map(t => (
              <Card key={t.id} className="p-4 border border-gray-200 bg-gray-50">
                <div className="flex justify-between items-center mb-2">
                  <h4 className="font-bold text-sm text-gray-900">{t.tankName}</h4>
                  <Badge variant="success">Active</Badge>
                </div>
                <div className="text-2xl font-bold font-mono text-gray-900">
                  {t.currentStockLitres.toLocaleString()} <span className="text-sm font-normal text-gray-500">Litres</span>
                </div>
                <div className="mt-2 text-xs text-gray-600 flex justify-between font-mono">
                  <span>Capacity: {t.capacityLitres.toLocaleString()} L</span>
                  <span>Dip Rod: {t.currentDipMm} mm</span>
                </div>
              </Card>
            ))}
          </div>

          <Card className="p-5 border border-gray-200">
            <h4 className="font-bold text-sm text-gray-900 mb-3">Recent Machinery Fueling Logs</h4>
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead className="bg-[#1A1A1A] text-white uppercase font-semibold">
                  <tr>
                    <th className="p-3">Log #</th>
                    <th className="p-3">Timestamp</th>
                    <th className="p-3">Vehicle / Equipment</th>
                    <th className="p-3">Driver / Operator</th>
                    <th className="p-3 text-right">Quantity (L)</th>
                    <th className="p-3 text-right">Hour Meter</th>
                    <th className="p-3 text-right">Efficiency</th>
                    <th className="p-3">Variance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {dieselLogs.map(l => (
                    <tr key={l.id} className="hover:bg-gray-50">
                      <td className="p-3 font-mono font-bold text-gray-900">{l.logNumber}</td>
                      <td className="p-3 text-gray-500">{new Date(l.dispenseTimestamp).toLocaleString('en-IN')}</td>
                      <td className="p-3 font-semibold text-gray-800">{l.equipmentName || l.vehicleNumber || 'Plant Unit'}</td>
                      <td className="p-3 text-gray-600">{l.driverOrOperator}</td>
                      <td className="p-3 text-right font-mono font-bold text-base text-gray-900">{l.quantityLitres} L</td>
                      <td className="p-3 text-right font-mono">{l.hourMeterReading || '—'} hrs</td>
                      <td className="p-3 text-right font-mono">{l.computedLph ? `${l.computedLph} L/hr` : '—'}</td>
                      <td className="p-3">
                        {l.isVarianceAlert ? (
                          <Badge variant="danger">HIGH VARIANCE</Badge>
                        ) : (
                          <Badge variant="success">NORMAL</Badge>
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

      {/* TAB 10: MACHINERY SPARES */}
      {activeTab === 'spares' && (
        <Card className="p-5 border border-gray-200 space-y-4">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-base font-bold text-gray-900 flex items-center space-x-2">
                <Wrench className="w-5 h-5 text-gold-500" />
                <span>Crusher, Screen & Conveyor Machinery Spares</span>
              </h3>
              <p className="text-xs text-gray-500 mt-0.5">
                Criticality tagging (Vital/Essential) to prevent crushing plant downtime and equipment breakdowns.
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-[#1A1A1A] text-white uppercase font-semibold">
                <tr>
                  <th className="p-3">Part Number</th>
                  <th className="p-3">Spare Part Description</th>
                  <th className="p-3">Compatible Asset</th>
                  <th className="p-3">Manufacturer</th>
                  <th className="p-3 text-right">Lead Time</th>
                  <th className="p-3 text-right">Current Stock</th>
                  <th className="p-3">Criticality</th>
                  <th className="p-3">Plant Shutdown Risk</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {items
                  .filter(i => i.category === ItemClassification.CRUSHER_SPARE || i.category === ItemClassification.CONVEYOR_SPARE)
                  .map(s => (
                    <tr key={s.id} className="hover:bg-gray-50">
                      <td className="p-3 font-mono font-bold text-gray-900">{s.partNumber || s.itemCode}</td>
                      <td className="p-3 font-semibold text-gray-800">{s.name}</td>
                      <td className="p-3 font-medium text-gray-700">
                        {equipment.find(e => s.compatibleEquipmentIds?.includes(e.id))?.name || 'Multi-Crusher Compatible'}
                      </td>
                      <td className="p-3 text-gray-600">{s.manufacturer || 'Sandvik/Metso'}</td>
                      <td className="p-3 text-right font-mono">{s.leadTimeDays} days</td>
                      <td className="p-3 text-right font-mono font-bold text-base text-gray-900">
                        {s.currentStock} {s.baseUom}
                      </td>
                      <td className="p-3">
                        <Badge variant={s.criticality === ItemCriticality.VITAL ? 'danger' : 'warning'}>
                          {s.criticality}
                        </Badge>
                      </td>
                      <td className="p-3">
                        {s.currentStock <= 0 ? (
                          <Badge variant="danger">HIGH DOWNTIME RISK</Badge>
                        ) : s.currentStock <= s.reorderPoint ? (
                          <Badge variant="warning">REORDER SOON</Badge>
                        ) : (
                          <Badge variant="success">PROTECTED</Badge>
                        )}
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {/* TAB 11: PHYSICAL VERIFICATION & SAN */}
      {activeTab === 'verification' && (
        <Card className="p-5 border border-gray-200 space-y-4">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-base font-bold text-gray-900 flex items-center space-x-2">
                <ClipboardCheck className="w-5 h-5 text-gold-500" />
                <span>Physical Stock Verification & Stock Adjustment Notes (SAN)</span>
              </h3>
              <p className="text-xs text-gray-500 mt-0.5">
                Two-stage physical audit count, system variance calculation, and manager approval.
              </p>
            </div>
            <Button size="sm" variant="primary" onClick={() => setShowCountModal(true)} className="bg-gold-500 hover:bg-gold-600 text-charcoal-950 font-bold">
              <Plus className="w-4 h-4 mr-1" />
              New Physical Count
            </Button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-[#1A1A1A] text-white uppercase font-semibold">
                <tr>
                  <th className="p-3">Count #</th>
                  <th className="p-3">Date</th>
                  <th className="p-3">Location</th>
                  <th className="p-3">Auditor</th>
                  <th className="p-3 text-right">Items Verified</th>
                  <th className="p-3 text-right">Variance Value</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {stockCounts.map(c => (
                  <tr key={c.id} className="hover:bg-gray-50">
                    <td className="p-3 font-mono font-bold text-gray-900">{c.countNumber}</td>
                    <td className="p-3 text-gray-600">{c.countDate}</td>
                    <td className="p-3 font-semibold text-gray-800">{c.location}</td>
                    <td className="p-3 text-gray-600">{c.conductedByUserName}</td>
                    <td className="p-3 text-right font-mono font-bold">{c.items.length}</td>
                    <td className={`p-3 text-right font-mono font-bold ${c.totalVarianceValue < 0 ? 'text-red-600' : 'text-emerald-700'}`}>
                      ₹{c.totalVarianceValue.toLocaleString()}
                    </td>
                    <td className="p-3">
                      <Badge variant={c.status === 'APPROVED' ? 'success' : 'warning'}>
                        {c.status}
                      </Badge>
                    </td>
                    <td className="p-3">
                      {c.status === 'SUBMITTED' && (
                        <Button size="sm" variant="outline" onClick={() => handleApproveStockCount(c.id)} className="text-xs px-2 py-0.5 border-emerald-300 text-emerald-800 bg-emerald-50">
                          Approve SAN
                        </Button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {/* TAB 12: LOW-STOCK ALERTS */}
      {activeTab === 'alerts' && (
        <Card className="p-5 border border-gray-200 space-y-4">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-base font-bold text-gray-900 flex items-center space-x-2">
                <AlertTriangle className="w-5 h-5 text-red-600" />
                <span>Low-Stock & Reorder Point Alert Engine ({lowStockAlerts.length})</span>
              </h3>
              <p className="text-xs text-gray-500 mt-0.5">
                Automated threshold detection and recommended replenishment orders.
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-[#1A1A1A] text-white uppercase font-semibold">
                <tr>
                  <th className="p-3">Item Code</th>
                  <th className="p-3">Material Name</th>
                  <th className="p-3">Category</th>
                  <th className="p-3 text-right">Current Stock</th>
                  <th className="p-3 text-right">Reorder Point</th>
                  <th className="p-3 text-right">Suggested Order</th>
                  <th className="p-3">Alert Level</th>
                  <th className="p-3">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {lowStockAlerts.map(a => (
                  <tr key={a.id} className="hover:bg-gray-50">
                    <td className="p-3 font-mono font-bold text-gray-900">{a.itemCode}</td>
                    <td className="p-3 font-semibold text-gray-800">{a.itemName}</td>
                    <td className="p-3 text-gray-600">{a.category}</td>
                    <td className="p-3 text-right font-mono font-bold text-base text-red-600">
                      {a.currentStock} {a.uom}
                    </td>
                    <td className="p-3 text-right font-mono text-gray-600">
                      {a.reorderPoint} {a.uom}
                    </td>
                    <td className="p-3 text-right font-mono font-bold text-emerald-700">
                      {a.reorderQuantity} {a.uom}
                    </td>
                    <td className="p-3">
                      <Badge variant={a.alertLevel === StockAlertLevel.OUT_OF_STOCK ? 'danger' : a.alertLevel === StockAlertLevel.CRITICAL ? 'danger' : 'warning'}>
                        {a.alertLevel}
                      </Badge>
                    </td>
                    <td className="p-3">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          setPrItemId(a.itemId);
                          setPrItemQty(String(a.reorderQuantity));
                          setShowPrModal(true);
                        }}
                        className="text-xs px-2 py-0.5 border-gold-400 text-charcoal-900 bg-amber-50"
                      >
                        Raise PR
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {/* MODAL 1: NEW ITEM */}
      <Modal isOpen={showItemModal} onClose={() => setShowItemModal(false)} title="Create New Material / Item Master">
        <form onSubmit={handleCreateItem} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Item Code *</label>
              <Input value={newItemCode} onChange={e => setNewItemCode(e.target.value.toUpperCase())} placeholder="e.g. SPR-CONE-01" required />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Item Name *</label>
              <Input value={newItemName} onChange={e => setNewItemName(e.target.value)} placeholder="Full Material Name" required />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Category *</label>
              <Select value={newItemCategory} onChange={e => setNewItemCategory(e.target.value as any)}>
                <option value={ItemClassification.RAW_MATERIAL}>Raw Material</option>
                <option value={ItemClassification.FINISHED_GOODS}>Finished Aggregate</option>
                <option value={ItemClassification.FUEL_LUBRICANT}>Fuel / Lubricant</option>
                <option value={ItemClassification.CRUSHER_SPARE}>Crusher Spare</option>
                <option value={ItemClassification.CONVEYOR_SPARE}>Conveyor Spare</option>
                <option value={ItemClassification.WORKSHOP_STORES}>Workshop Stores</option>
              </Select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Base UOM *</label>
              <Select value={newItemUom} onChange={e => setNewItemUom(e.target.value)}>
                <option value="MT">Metric Tonne (MT)</option>
                <option value="PIECE">Piece (Pcs)</option>
                <option value="LITRE">Litre (L)</option>
                <option value="BRASS">Brass</option>
                <option value="CFT">Cubic Feet (CFT)</option>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Purchase Rate (₹)</label>
              <Input type="number" step="0.01" value={newItemRate} onChange={e => setNewItemRate(e.target.value)} required />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Min Stock</label>
              <Input type="number" value={newItemMinStock} onChange={e => setNewItemMinStock(e.target.value)} required />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Reorder Point</label>
              <Input type="number" value={newItemReorderPoint} onChange={e => setNewItemReorderPoint(e.target.value)} required />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Storage Location *</label>
            <Input value={newItemLocation} onChange={e => setNewItemLocation(e.target.value)} placeholder="e.g. Central Warehouse / Stockpile Bay 1" required />
          </div>

          <div className="flex justify-end space-x-2 pt-3 border-t">
            <Button variant="secondary" onClick={() => setShowItemModal(false)}>Cancel</Button>
            <Button type="submit" variant="primary" className="bg-gold-500 hover:bg-gold-600 text-charcoal-950 font-bold">
              Save Item Master
            </Button>
          </div>
        </form>
      </Modal>

      {/* MODAL 2: NEW REQUISITION (PR) */}
      <Modal isOpen={showPrModal} onClose={() => setShowPrModal(false)} title="Create Purchase Requisition (Material Indent)">
        <form onSubmit={handleCreatePr} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Department *</label>
              <Input value={prDept} onChange={e => setPrDept(e.target.value)} required />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Cost Center *</label>
              <Input value={prCostCenter} onChange={e => setPrCostCenter(e.target.value)} required />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Select Item *</label>
              <Select value={prItemId} onChange={e => setPrItemId(e.target.value)}>
                {items.map(i => (
                  <option key={i.id} value={i.id}>{i.itemCode} — {i.name}</option>
                ))}
              </Select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Quantity Required *</label>
              <Input type="number" step="0.01" value={prItemQty} onChange={e => setPrItemQty(e.target.value)} required />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Business Justification *</label>
            <Input value={prJustification} onChange={e => setPrJustification(e.target.value)} placeholder="Reason for purchase" required />
          </div>

          <div className="flex justify-end space-x-2 pt-3 border-t">
            <Button variant="secondary" onClick={() => setShowPrModal(false)}>Cancel</Button>
            <Button type="submit" variant="primary" className="bg-gold-500 hover:bg-gold-600 text-charcoal-950 font-bold">
              Submit Requisition
            </Button>
          </div>
        </form>
      </Modal>

      {/* MODAL 3: LOG DIESEL DISPENSE */}
      <Modal isOpen={showFuelModal} onClose={() => setShowFuelModal(false)} title="Log Machinery Diesel Dispense">
        <form onSubmit={handleCreateDieselDispense} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Storage Tank *</label>
              <Select value={fuelTankId} onChange={e => setFuelTankId(e.target.value)}>
                {fuelTanks.map(t => (
                  <option key={t.id} value={t.id}>{t.tankName} ({t.currentStockLitres} L avail)</option>
                ))}
              </Select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Quantity (Litres) *</label>
              <Input type="number" step="0.1" value={fuelLitres} onChange={e => setFuelLitres(e.target.value)} required />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Vehicle / Equipment Number</label>
              <Input value={fuelVehicle} onChange={e => setFuelVehicle(e.target.value)} placeholder="e.g. AP39TG8899" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Hour Meter Reading</label>
              <Input type="number" step="0.1" value={fuelHourMeter} onChange={e => setFuelHourMeter(e.target.value)} placeholder="hrs" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Driver / Equipment Operator *</label>
            <Input value={fuelOperator} onChange={e => setFuelOperator(e.target.value)} required />
          </div>

          <div className="flex justify-end space-x-2 pt-3 border-t">
            <Button variant="secondary" onClick={() => setShowFuelModal(false)}>Cancel</Button>
            <Button type="submit" variant="primary" className="bg-gold-500 hover:bg-gold-600 text-charcoal-950 font-bold">
              Confirm Dispensing
            </Button>
          </div>
        </form>
      </Modal>

      {/* MODAL 4: PHYSICAL STOCK COUNT */}
      <Modal isOpen={showCountModal} onClose={() => setShowCountModal(false)} title="Record Physical Stock Verification">
        <form onSubmit={handleCreateStockCount} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Storage Yard / Location *</label>
            <Input value={countLocation} onChange={e => setCountLocation(e.target.value)} required />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Material Item *</label>
              <Select value={countItemId} onChange={e => setCountItemId(e.target.value)}>
                {items.map(i => (
                  <option key={i.id} value={i.id}>{i.itemCode} — {i.name}</option>
                ))}
              </Select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Physical Verified Qty *</label>
              <Input type="number" step="0.01" value={countPhysicalQty} onChange={e => setCountPhysicalQty(e.target.value)} required />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Verification Reason / Remarks *</label>
            <Input value={countReason} onChange={e => setCountReason(e.target.value)} required />
          </div>

          <div className="flex justify-end space-x-2 pt-3 border-t">
            <Button variant="secondary" onClick={() => setShowCountModal(false)}>Cancel</Button>
            <Button type="submit" variant="primary" className="bg-gold-500 hover:bg-gold-600 text-charcoal-950 font-bold">
              Submit Count for Audit
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
export default InventoryView;
