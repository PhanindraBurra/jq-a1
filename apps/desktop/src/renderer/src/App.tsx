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
  DollarSign,
  Gauge,
  Fuel,
  AlertTriangle,
  CheckSquare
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
  WeighbridgeInwardDto,
  ProductionRunDto,
  DieselConsumptionDto,
  StockBalanceDto,
  StockCountDto,
  StockCountStatus,
  StockMovementType,
  SalesInvoiceDto,
  DeliveryChallanDto,
  DebtorAgeingItemDto,
  InvoicePaymentStatus,
  PurchaseBillDto,
  CreditorAgeingItemDto,
  DueThisWeekItemDto,
  Gstr1SummaryDto,
  Gstr3bSummaryDto,
  HsnSummaryDto,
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

  // Phase 4: Inventory & Crushing Production Engine State
  const [inventorySubTab, setInventorySubTab] = useState<'stocks' | 'inward' | 'verification' | 'diesel'>('stocks');
  const [stockBalances, setStockBalances] = useState<StockBalanceDto[]>([
    { id: 'sb-1', companyId: '50000000-0000-0000-0000-000000000001', materialId: '80000000-0000-0000-0000-000000000001', materialName: 'Raw Stone Boulders (ROM)', category: MaterialCategory.RAW_STONE, currentStock: 4850.5, uom: 'Tonne', reorderLevel: 500, lastUpdatedAt: '2026-05-12T18:00:00Z' },
    { id: 'sb-2', companyId: '50000000-0000-0000-0000-000000000001', materialId: '80000000-0000-0000-0000-000000000002', materialName: '20mm Graded Aggregate', category: MaterialCategory.AGGREGATE, currentStock: 3420.0, uom: 'Tonne', reorderLevel: 300, lastUpdatedAt: '2026-05-12T18:00:00Z' },
    { id: 'sb-3', companyId: '50000000-0000-0000-0000-000000000001', materialId: '80000000-0000-0000-0000-000000000003', materialName: 'M-Sand (Zone II Crushed)', category: MaterialCategory.MANUFACTURED_SAND, currentStock: 2150.0, uom: 'Tonne', reorderLevel: 250, lastUpdatedAt: '2026-05-12T18:00:00Z' },
    { id: 'sb-4', companyId: '50000000-0000-0000-0000-000000000001', materialId: '80000000-0000-0000-0000-000000000004', materialName: '10mm Graded Chips', category: MaterialCategory.AGGREGATE, currentStock: 1280.0, uom: 'Tonne', reorderLevel: 200, lastUpdatedAt: '2026-05-12T18:00:00Z' },
    { id: 'sb-5', companyId: '50000000-0000-0000-0000-000000000001', materialId: '80000000-0000-0000-0000-000000000005', materialName: 'Diesel HSD', category: MaterialCategory.FUEL, currentStock: 6850.0, uom: 'Litre', reorderLevel: 1000, lastUpdatedAt: '2026-05-12T18:00:00Z' }
  ]);

  const [inwardSlips, setInwardSlips] = useState<WeighbridgeInwardDto[]>([
    {
      id: 'i0000000-0000-0000-0000-000000000001',
      companyId: '50000000-0000-0000-0000-000000000001',
      slipNumber: 'INW/26-27/0001',
      inwardDate: '2026-05-12',
      vehicleNumber: 'AP39TY4582',
      driverName: 'K. Subba Rao',
      supplierName: 'Quarry Lease Bench 4',
      quarryPitSource: 'Pit Face A (Granite)',
      materialId: '80000000-0000-0000-0000-000000000001',
      materialName: 'Raw Stone Boulders',
      grossWeightMt: 44.52,
      tareWeightMt: 12.18,
      netWeightMt: 32.34,
      royaltyPermitNumber: 'M-PERMIT-2026-0941',
      transitPassNumber: 'DMG-TP-8812',
      status: 'COMPLETED',
      createdAt: '2026-05-12T09:30:00Z'
    }
  ]);

  const [productionRuns, setProductionRuns] = useState<ProductionRunDto[]>([
    {
      id: 'p0000000-0000-0000-0000-000000000001',
      companyId: '50000000-0000-0000-0000-000000000001',
      runNumber: 'PROD/26-27/0001',
      runDate: '2026-05-12',
      shift: 'Day',
      crusherUnit: 'Crushing Plant Line 1',
      machineHours: 8.5,
      electricityKwh: 1240,
      rawMaterialId: '80000000-0000-0000-0000-000000000001',
      rawMaterialConsumedMt: 120.0,
      totalFinishedGoodsMt: 112.5,
      processLossMt: 7.5,
      yieldPercentage: 93.75,
      abnormalYieldFlag: false,
      outputs: [
        { materialId: '80000000-0000-0000-0000-000000000002', materialName: '20mm Graded Aggregate', gradeSize: '20mm', quantityProducedMt: 52.0, outputPercentage: 43.33 },
        { materialId: '80000000-0000-0000-0000-000000000003', materialName: 'M-Sand (Zone II)', gradeSize: 'M-Sand', quantityProducedMt: 38.0, outputPercentage: 31.67 },
        { materialId: '80000000-0000-0000-0000-000000000004', materialName: '10mm Graded Chips', gradeSize: '10mm', quantityProducedMt: 22.5, outputPercentage: 18.75 }
      ],
      createdAt: '2026-05-12T18:00:00Z'
    }
  ]);

  const [stockCounts, setStockCounts] = useState<StockCountDto[]>([
    {
      id: 'sc-1',
      companyId: '50000000-0000-0000-0000-000000000001',
      countNumber: 'STK-AUD/26-27/0001',
      auditDate: '2026-05-10',
      materialId: '80000000-0000-0000-0000-000000000002',
      materialName: '20mm Graded Aggregate',
      bookStockMt: 3435.0,
      physicalStockMt: 3420.0,
      differenceMt: -15.0,
      status: StockCountStatus.APPROVED,
      notes: 'Monthly physical stockpile measurement via total station survey',
      createdAt: '2026-05-10T17:00:00Z'
    }
  ]);

  const [dieselLogs, setDieselLogs] = useState<DieselConsumptionDto[]>([
    {
      id: 'd-1',
      companyId: '50000000-0000-0000-0000-000000000001',
      slipNumber: 'DSL/26-27/0001',
      issueDate: '2026-05-12',
      equipmentType: 'Primary Crusher GenSet 500kVA',
      vehicleOrEquipmentId: 'GEN-01',
      openingMeter: 3450,
      closingMeter: 3458,
      hoursOrKmRun: 8,
      quantityLitres: 160,
      dieselMaterialId: '80000000-0000-0000-0000-000000000005',
      purpose: 'Power generation for day crushing shift',
      createdAt: '2026-05-12T08:00:00Z'
    }
  ]);

  // Inward Form State
  const [inwVehicle, setInwVehicle] = useState('AP39TY9821');
  const [inwDriver, setInwDriver] = useState('M. Narayana');
  const [inwSupplier, setInwSupplier] = useState('Quarry Bench #1');
  const [inwGross, setInwGross] = useState('45.20');
  const [inwTare, setInwTare] = useState('12.50');
  const [inwRoyalty, setInwRoyalty] = useState('M-PERMIT-26-0994');
  const [inwTransit, setInwTransit] = useState('DMG-TP-1029');
  const [inwFormError, setInwFormError] = useState<string | null>(null);

  // Production Form State
  const [prodDate, setProdDate] = useState('2026-05-15');
  const [prodShift, setProdShift] = useState<'Day' | 'Night' | 'General'>('Day');
  const [prodHours, setProdHours] = useState('8.0');
  const [prodKwh, setProdKwh] = useState('1150');
  const [prodRawInput, setProdRawInput] = useState('100.0');
  const [prodOut40mm, setProdOut40mm] = useState('20.0');
  const [prodOut20mm, setProdOut20mm] = useState('45.0');
  const [prodOut10mm, setProdOut10mm] = useState('15.0');
  const [prodOutMsand, setProdOutMsand] = useState('14.0');
  const [prodFormError, setProdFormError] = useState<string | null>(null);

  // Diesel Form State
  const [dslEquipType, setDslEquipType] = useState('Excavator CAT 320D');
  const [dslEquipId, setDslEquipId] = useState('EXC-01');
  const [dslQty, setDslQty] = useState('140');
  const [dslMeterOpen, setDslMeterOpen] = useState('4520');
  const [dslMeterClose, setDslMeterClose] = useState('4530');
  const [dslPurpose, setDslPurpose] = useState('Bench blast clearing');
  const [dslFormError, setDslFormError] = useState<string | null>(null);

  // Stock Audit Form State
  const [auditMatId, setAuditMatId] = useState('80000000-0000-0000-0000-000000000002');
  const [auditPhysicalStock, setAuditPhysicalStock] = useState('3410.0');
  const [auditNotes, setAuditNotes] = useState('Routine laser survey of stockpile #2');
  const [auditFormError, setAuditFormError] = useState<string | null>(null);

  // Phase 5: Sales Billing, Dispatch & Receivables State
  const [salesSubTab, setSalesSubTab] = useState<'invoices' | 'dispatch'>('invoices');
  const [showOverdueModal, setShowOverdueModal] = useState(true);

  const [invoices, setInvoices] = useState<SalesInvoiceDto[]>([
    {
      id: 'inv-1',
      companyId: '50000000-0000-0000-0000-000000000001',
      invoiceNumber: 'INV/26-27/0001',
      invoiceDate: '2026-05-02',
      dueDate: '2026-06-01',
      customerPartyId: '70000000-0000-0000-0000-000000000001',
      customerName: 'Sri Venkateswara Constructions',
      customerGstin: '37AAAAJ1234A1Z5',
      placeOfSupply: '37-Andhra Pradesh',
      isInterstate: false,
      vehicleNumber: 'AP39TY4582',
      driverName: 'K. Subba Rao',
      destinationSite: 'NH-16 Flyover Bridge Site Package 2',
      ewayBillNumber: '371089204812',
      subtotalTaxable: 21600.0,
      cgstAmount: 540.0,
      sgstAmount: 540.0,
      igstAmount: 0.0,
      totalTaxAmount: 1080.0,
      roundOff: 0.0,
      grandTotal: 22680.0,
      paidAmount: 0.0,
      balanceAmount: 22680.0,
      paymentStatus: InvoicePaymentStatus.UNPAID,
      creditDays: 30,
      status: 'POSTED',
      lines: [
        {
          id: 'inv-l-1',
          materialId: '80000000-0000-0000-0000-000000000002',
          materialName: '20mm Graded Aggregate',
          hsnCode: '25171010',
          quantity: 45.0,
          uom: 'Tonne',
          unitRate: 480.0,
          taxableAmount: 21600.0,
          cgstRate: 2.5,
          cgstAmount: 540.0,
          sgstRate: 2.5,
          sgstAmount: 540.0,
          igstRate: 0.0,
          igstAmount: 0.0,
          totalAmount: 22680.0
        }
      ],
      createdAt: '2026-05-02T10:00:00Z'
    },
    {
      id: 'inv-2',
      companyId: '50000000-0000-0000-0000-000000000001',
      invoiceNumber: 'INV/26-27/0002',
      invoiceDate: '2026-04-10',
      dueDate: '2026-05-10',
      customerPartyId: '70000000-0000-0000-0000-000000000001',
      customerName: 'Sri Venkateswara Constructions',
      customerGstin: '37AAAAJ1234A1Z5',
      placeOfSupply: '37-Andhra Pradesh',
      isInterstate: false,
      vehicleNumber: 'AP39TY9821',
      driverName: 'M. Narayana',
      destinationSite: 'R&B Canal Lining Works',
      subtotalTaxable: 45000.0,
      cgstAmount: 1125.0,
      sgstAmount: 1125.0,
      igstAmount: 0.0,
      totalTaxAmount: 2250.0,
      roundOff: 0.0,
      grandTotal: 47250.0,
      paidAmount: 0.0,
      balanceAmount: 47250.0,
      paymentStatus: InvoicePaymentStatus.UNPAID,
      creditDays: 30,
      status: 'POSTED',
      lines: [
        {
          id: 'inv-l-2',
          materialId: '80000000-0000-0000-0000-000000000003',
          materialName: 'M-Sand (Zone II Crushed Sand)',
          hsnCode: '25171020',
          quantity: 80.0,
          uom: 'Tonne',
          unitRate: 562.5,
          taxableAmount: 45000.0,
          cgstRate: 2.5,
          cgstAmount: 1125.0,
          sgstRate: 2.5,
          sgstAmount: 1125.0,
          igstRate: 0.0,
          igstAmount: 0.0,
          totalAmount: 47250.0
        }
      ],
      createdAt: '2026-04-10T14:30:00Z'
    }
  ]);

  const [challans, setChallans] = useState<DeliveryChallanDto[]>([
    {
      id: 'dc-1',
      companyId: '50000000-0000-0000-0000-000000000001',
      challanNumber: 'DC/26-27/0001',
      dispatchDate: '2026-05-18',
      customerPartyId: '70000000-0000-0000-0000-000000000001',
      customerName: 'Sri Venkateswara Constructions',
      vehicleNumber: 'AP39TY4582',
      driverName: 'K. Subba Rao',
      destinationSite: 'NH-16 Flyover Bridge Site Package 2',
      materialId: '80000000-0000-0000-0000-000000000002',
      materialName: '20mm Graded Aggregate',
      quantityDispatchedMt: 32.5,
      grossWeightMt: 44.8,
      tareWeightMt: 12.3,
      netWeightMt: 32.5,
      status: 'DISPATCHED',
      idempotencyKey: 'idemp-seed-dc-01',
      createdAt: '2026-05-18T11:00:00Z'
    }
  ]);

  const [debtorAgeing] = useState<DebtorAgeingItemDto[]>([
    {
      customerPartyId: '70000000-0000-0000-0000-000000000001',
      customerName: 'Sri Venkateswara Constructions',
      customerPhone: '+91 98490 55667',
      creditLimit: 500000.0,
      creditDays: 30,
      currentBalance: 420000.0,
      bucket0To30: 140000.0,
      bucket31To60: 180000.0,
      bucket61To90: 100000.0,
      bucket90Plus: 0.0,
      totalOutstanding: 420000.0,
      isOverdue: true,
      isCreditLimitExceeded: false,
      overdueBillsCount: 3
    },
    {
      customerPartyId: '70000000-0000-0000-0000-000000000002',
      customerName: 'Navayuga Infra Projects Ltd',
      customerPhone: '+91 94401 22334',
      creditLimit: 300000.0,
      creditDays: 45,
      currentBalance: 345000.0,
      bucket0To30: 45000.0,
      bucket31To60: 120000.0,
      bucket61To90: 80000.0,
      bucket90Plus: 100000.0,
      totalOutstanding: 345000.0,
      isOverdue: true,
      isCreditLimitExceeded: true,
      overdueBillsCount: 4
    }
  ]);

  // Invoice Form State
  const [invCustId, setInvCustId] = useState('70000000-0000-0000-0000-000000000001');
  const [invDate, setInvDate] = useState('2026-05-20');
  const [invVehicle, setInvVehicle] = useState('AP39TY1234');
  const [invDriver, setInvDriver] = useState('R. Appa Rao');
  const [invDestination, setInvDestination] = useState('Smart City R&B Corridor');
  const [invEway, setInvEway] = useState('371089204999');
  const [invMatId, setInvMatId] = useState('80000000-0000-0000-0000-000000000002');
  const [invQty, setInvQty] = useState('30.0');
  const [invRate, setInvRate] = useState('480.0');
  const [invGstPercent, setInvGstPercent] = useState('5.0');
  const [invIsInterstate, setInvIsInterstate] = useState(false);
  const [invFormError, setInvFormError] = useState<string | null>(null);

  // Dispatch Challan Form State
  const [chCustId, setChCustId] = useState('70000000-0000-0000-0000-000000000001');
  const [chVehicle, setChVehicle] = useState('AP39TY7788');
  const [chDriver, setChDriver] = useState('G. Venkatesh');
  const [chDestination, setChDestination] = useState('Expressway Service Road Site');
  const [chMatId, setChMatId] = useState('80000000-0000-0000-0000-000000000002');
  const [chGross, setChGross] = useState('42.80');
  const [chTare, setChTare] = useState('12.30');
  const [chFormError, setChFormError] = useState<string | null>(null);

  // Phase 6 & 7: Purchases, Payables, Statutory GST & Financial Reports State
  const [purchasesSubTab, setPurchasesSubTab] = useState<'bills' | 'planner' | 'creditors'>('bills');
  const [reportsSubTab, setReportsSubTab] = useState<'gstr1' | 'gstr3b' | 'hsn' | 'pnl' | 'balancesheet' | 'stock'>('gstr3b');

  const [purchaseBills, setPurchaseBills] = useState<PurchaseBillDto[]>([
    {
      id: 'pb-1',
      companyId: '50000000-0000-0000-0000-000000000001',
      billNumber: 'PUR/26-27/0001',
      supplierInvoiceNumber: 'INV-IOCL-9812',
      supplierInvoiceDate: '2026-05-10',
      billDate: '2026-05-10',
      dueDate: '2026-05-25',
      supplierPartyId: '70000000-0000-0000-0000-000000000003',
      supplierName: 'Indian Oil Corporation Ltd (IOCL)',
      supplierGstin: '37AAACI1234A1Z1',
      isInterstate: false,
      subtotalTaxable: 425000.0,
      cgstAmount: 0.0,
      sgstAmount: 0.0,
      igstAmount: 0.0,
      totalTaxAmount: 0.0,
      roundOff: 0.0,
      grandTotal: 425000.0,
      paidAmount: 200000.0,
      balanceAmount: 225000.0,
      paymentStatus: 'PARTIAL',
      creditDays: 15,
      status: 'POSTED',
      lines: [
        {
          id: 'pbl-1',
          materialId: '80000000-0000-0000-0000-000000000005',
          materialName: 'Diesel HSD Bulk Tanker',
          hsnCode: '27101930',
          quantity: 5000.0,
          uom: 'Litre',
          unitRate: 85.0,
          taxableAmount: 425000.0,
          cgstRate: 0.0,
          cgstAmount: 0.0,
          sgstRate: 0.0,
          sgstAmount: 0.0,
          igstRate: 0.0,
          igstAmount: 0.0,
          totalAmount: 425000.0
        }
      ],
      createdAt: '2026-05-10T12:00:00Z'
    },
    {
      id: 'pb-2',
      companyId: '50000000-0000-0000-0000-000000000001',
      billNumber: 'PUR/26-27/0002',
      supplierInvoiceNumber: 'LT-PARTS-4412',
      supplierInvoiceDate: '2026-05-12',
      billDate: '2026-05-12',
      dueDate: '2026-06-11',
      supplierPartyId: '70000000-0000-0000-0000-000000000004',
      supplierName: 'L&T Crusher Spares & Equipment',
      supplierGstin: '37AAACL9999L1Z8',
      isInterstate: false,
      subtotalTaxable: 55000.0,
      cgstAmount: 4950.0,
      sgstAmount: 4950.0,
      igstAmount: 0.0,
      totalTaxAmount: 9900.0,
      roundOff: 0.0,
      grandTotal: 64900.0,
      paidAmount: 0.0,
      balanceAmount: 64900.0,
      paymentStatus: 'UNPAID',
      creditDays: 30,
      status: 'POSTED',
      lines: [
        {
          id: 'pbl-2',
          materialId: '80000000-0000-0000-0000-000000000007',
          materialName: 'Cone Crusher Mantle & Concave',
          hsnCode: '84749000',
          quantity: 1.0,
          uom: 'Piece',
          unitRate: 55000.0,
          taxableAmount: 55000.0,
          cgstRate: 9.0,
          cgstAmount: 4950.0,
          sgstRate: 9.0,
          sgstAmount: 4950.0,
          igstRate: 0.0,
          igstAmount: 0.0,
          totalAmount: 64900.0
        }
      ],
      createdAt: '2026-05-12T15:00:00Z'
    }
  ]);

  const [creditorAgeing] = useState<CreditorAgeingItemDto[]>([
    {
      supplierPartyId: '70000000-0000-0000-0000-000000000003',
      supplierName: 'Indian Oil Corporation Ltd (IOCL)',
      supplierGstin: '37AAACI1234A1Z1',
      creditDays: 15,
      currentBalance: 225000.0,
      bucket0To30: 225000.0,
      bucket31To60: 0.0,
      bucket61To90: 0.0,
      bucket90Plus: 0.0,
      totalOutstanding: 225000.0,
      overdueBillsCount: 0
    },
    {
      supplierPartyId: '70000000-0000-0000-0000-000000000004',
      supplierName: 'L&T Crusher Spares & Equipment',
      supplierGstin: '37AAACL9999L1Z8',
      creditDays: 30,
      currentBalance: 64900.0,
      bucket0To30: 64900.0,
      bucket31To60: 0.0,
      bucket61To90: 0.0,
      bucket90Plus: 0.0,
      totalOutstanding: 64900.0,
      overdueBillsCount: 0
    }
  ]);

  const [dueThisWeek] = useState<DueThisWeekItemDto[]>([
    {
      purchaseBillId: 'pb-1',
      billNumber: 'PUR/26-27/0001',
      supplierInvoiceNumber: 'INV-IOCL-9812',
      supplierName: 'Indian Oil Corporation Ltd (IOCL)',
      dueDate: '2026-05-25',
      balanceAmount: 225000.0,
      daysRemaining: 4,
      status: 'DUE IN 4 DAYS'
    }
  ]);

  // Purchase Bill Form State
  const [purSupplierId, setPurSupplierId] = useState('70000000-0000-0000-0000-000000000003');
  const [purInvoiceNo, setPurInvoiceNo] = useState('IOCL-TANK-9941');
  const [purInvoiceDate, setPurInvoiceDate] = useState('2026-05-20');
  const [purBillDate, setPurBillDate] = useState('2026-05-20');
  const [purMatId, setPurMatId] = useState('80000000-0000-0000-0000-000000000005');
  const [purQty, setPurQty] = useState('4000.0');
  const [purRate, setPurRate] = useState('86.0');
  const [purGstPercent, setPurGstPercent] = useState('0.0');
  const [purInwardSlipId, setPurInwardSlipId] = useState('');
  const [purCreditDays, setPurCreditDays] = useState('15');
  const [purFormError, setPurFormError] = useState<string | null>(null);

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

  // Phase 4 Handlers
  const handleCreateInward = (e: React.FormEvent) => {
    e.preventDefault();
    setInwFormError(null);

    const gross = parseFloat(inwGross) || 0;
    const tare = parseFloat(inwTare) || 0;

    if (tare >= gross) {
      setInwFormError('Tare weight must be strictly less than Gross weight');
      return;
    }

    const net = gross - tare;
    const slipNumber = `INW/26-27/${String(inwardSlips.length + 1).padStart(4, '0')}`;

    const newInward: WeighbridgeInwardDto = {
      id: Math.random().toString(),
      companyId: '50000000-0000-0000-0000-000000000001',
      slipNumber,
      inwardDate: new Date().toISOString().split('T')[0],
      vehicleNumber: inwVehicle.trim().toUpperCase(),
      driverName: inwDriver.trim(),
      supplierName: inwSupplier.trim(),
      quarryPitSource: 'Quarry Pit Face A',
      materialId: '80000000-0000-0000-0000-000000000001',
      materialName: 'Raw Stone Boulders (ROM)',
      grossWeightMt: parseFloat(gross.toFixed(3)),
      tareWeightMt: parseFloat(tare.toFixed(3)),
      netWeightMt: parseFloat(net.toFixed(3)),
      royaltyPermitNumber: inwRoyalty.trim() || undefined,
      transitPassNumber: inwTransit.trim() || undefined,
      status: 'COMPLETED',
      createdAt: new Date().toISOString()
    };

    setInwardSlips([newInward, ...inwardSlips]);

    // Update raw stone stock
    setStockBalances(prev => prev.map(sb => {
      if (sb.materialId === '80000000-0000-0000-0000-000000000001') {
        return { ...sb, currentStock: parseFloat((sb.currentStock + net).toFixed(3)) };
      }
      return sb;
    }));

    alert(`Weighbridge Slip ${slipNumber} created: Net ${net.toFixed(3)} MT added to Raw Boulders stockpile.`);
    setInwVehicle('');
    setInwDriver('');
  };

  const handleCreateProductionRun = (e: React.FormEvent) => {
    e.preventDefault();
    setProdFormError(null);

    const rawConsumed = parseFloat(prodRawInput) || 0;
    const out40 = parseFloat(prodOut40mm) || 0;
    const out20 = parseFloat(prodOut20mm) || 0;
    const out10 = parseFloat(prodOut10mm) || 0;
    const outMsand = parseFloat(prodOutMsand) || 0;

    const totalOutput = out40 + out20 + out10 + outMsand;

    if (totalOutput > rawConsumed) {
      setProdFormError(`Total finished goods produced (${totalOutput.toFixed(2)} MT) cannot exceed raw boulder input (${rawConsumed.toFixed(2)} MT)`);
      return;
    }

    const rawStock = stockBalances.find(s => s.materialId === '80000000-0000-0000-0000-000000000001')?.currentStock || 0;
    if (rawConsumed > rawStock) {
      setProdFormError(`Insufficient raw stone stockpile! Available: ${rawStock.toFixed(2)} MT, Required: ${rawConsumed.toFixed(2)} MT`);
      return;
    }

    const processLoss = rawConsumed - totalOutput;
    const yieldPercentage = parseFloat(((totalOutput / rawConsumed) * 100).toFixed(2));
    const abnormalYieldFlag = yieldPercentage < 90;

    const runNumber = `PROD/26-27/${String(productionRuns.length + 1).padStart(4, '0')}`;

    const newRun: ProductionRunDto = {
      id: Math.random().toString(),
      companyId: '50000000-0000-0000-0000-000000000001',
      runNumber,
      runDate: prodDate,
      shift: prodShift,
      crusherUnit: 'Crushing Plant Line 1',
      machineHours: parseFloat(prodHours) || 8,
      electricityKwh: parseFloat(prodKwh) || 0,
      rawMaterialId: '80000000-0000-0000-0000-000000000001',
      rawMaterialConsumedMt: rawConsumed,
      totalFinishedGoodsMt: totalOutput,
      processLossMt: processLoss,
      yieldPercentage,
      abnormalYieldFlag,
      outputs: [
        { materialId: '80000000-0000-0000-0000-000000000006', materialName: '40mm Graded Aggregate', gradeSize: '40mm', quantityProducedMt: out40, outputPercentage: (out40/rawConsumed)*100 },
        { materialId: '80000000-0000-0000-0000-000000000002', materialName: '20mm Graded Aggregate', gradeSize: '20mm', quantityProducedMt: out20, outputPercentage: (out20/rawConsumed)*100 },
        { materialId: '80000000-0000-0000-0000-000000000004', materialName: '10mm Graded Chips', gradeSize: '10mm', quantityProducedMt: out10, outputPercentage: (out10/rawConsumed)*100 },
        { materialId: '80000000-0000-0000-0000-000000000003', materialName: 'M-Sand (Zone II)', gradeSize: 'M-Sand', quantityProducedMt: outMsand, outputPercentage: (outMsand/rawConsumed)*100 }
      ],
      createdAt: new Date().toISOString()
    };

    setProductionRuns([newRun, ...productionRuns]);

    // Atomic Stock Update
    setStockBalances(prev => prev.map(sb => {
      if (sb.materialId === '80000000-0000-0000-0000-000000000001') {
        return { ...sb, currentStock: parseFloat((sb.currentStock - rawConsumed).toFixed(3)) };
      }
      if (sb.materialId === '80000000-0000-0000-0000-000000000002') {
        return { ...sb, currentStock: parseFloat((sb.currentStock + out20).toFixed(3)) };
      }
      if (sb.materialId === '80000000-0000-0000-0000-000000000003') {
        return { ...sb, currentStock: parseFloat((sb.currentStock + outMsand).toFixed(3)) };
      }
      if (sb.materialId === '80000000-0000-0000-0000-000000000004') {
        return { ...sb, currentStock: parseFloat((sb.currentStock + out10).toFixed(3)) };
      }
      return sb;
    }));

    alert(`Crushing Run ${runNumber} posted. Yield: ${yieldPercentage}%. ${abnormalYieldFlag ? '⚠️ Abnormal process loss flagged (<90% yield).' : 'Optimal production yield.'}`);
  };

  const handleCreateDieselIssue = (e: React.FormEvent) => {
    e.preventDefault();
    setDslFormError(null);

    const q = parseFloat(dslQty) || 0;
    const dieselStock = stockBalances.find(s => s.materialId === '80000000-0000-0000-0000-000000000005')?.currentStock || 0;

    if (q > dieselStock) {
      setDslFormError(`Insufficient diesel in storage tank! Available: ${dieselStock} L, Requested: ${q} L`);
      return;
    }

    const open = parseFloat(dslMeterOpen) || 0;
    const close = parseFloat(dslMeterClose) || 0;
    const slipNumber = `DSL/26-27/${String(dieselLogs.length + 1).padStart(4, '0')}`;

    const newLog: DieselConsumptionDto = {
      id: Math.random().toString(),
      companyId: '50000000-0000-0000-0000-000000000001',
      slipNumber,
      issueDate: new Date().toISOString().split('T')[0],
      equipmentType: dslEquipType,
      vehicleOrEquipmentId: dslEquipId,
      openingMeter: open,
      closingMeter: close,
      hoursOrKmRun: Math.max(0, close - open),
      quantityLitres: q,
      dieselMaterialId: '80000000-0000-0000-0000-000000000005',
      purpose: dslPurpose,
      createdAt: new Date().toISOString()
    };

    setDieselLogs([newLog, ...dieselLogs]);
    setStockBalances(prev => prev.map(sb => {
      if (sb.materialId === '80000000-0000-0000-0000-000000000005') {
        return { ...sb, currentStock: parseFloat((sb.currentStock - q).toFixed(2)) };
      }
      return sb;
    }));

    alert(`Diesel issue ${slipNumber} logged: ${q} Litres issued to ${dslEquipType}.`);
  };

  const handleCreateStockAudit = (e: React.FormEvent) => {
    e.preventDefault();
    setAuditFormError(null);

    const physical = parseFloat(auditPhysicalStock) || 0;
    const targetMat = stockBalances.find(s => s.materialId === auditMatId);
    if (!targetMat) return;

    const book = targetMat.currentStock;
    const diff = physical - book;
    const countNumber = `STK-AUD/26-27/${String(stockCounts.length + 1).padStart(4, '0')}`;

    const newCount: StockCountDto = {
      id: Math.random().toString(),
      companyId: '50000000-0000-0000-0000-000000000001',
      countNumber,
      auditDate: new Date().toISOString().split('T')[0],
      materialId: targetMat.materialId,
      materialName: targetMat.materialName,
      bookStockMt: book,
      physicalStockMt: physical,
      differenceMt: diff,
      status: StockCountStatus.PENDING_APPROVAL,
      notes: auditNotes,
      createdAt: new Date().toISOString()
    };

    setStockCounts([newCount, ...stockCounts]);
    alert(`Stock count audit ${countNumber} submitted. Status: PENDING_APPROVAL. Note: Book stock is NOT modified until Super Admin approves.`);
  };

  const handleApproveStockCount = (countId: string) => {
    setStockCounts(prev => prev.map(c => {
      if (c.id === countId) {
        // Apply adjustment to stock balance
        setStockBalances(sbList => sbList.map(sb => {
          if (sb.materialId === c.materialId) {
            return { ...sb, currentStock: c.physicalStockMt };
          }
          return sb;
        }));
        return { ...c, status: StockCountStatus.APPROVED, approvedAt: new Date().toISOString() };
      }
      return c;
    }));

    alert('Stock audit adjustment APPROVED. Official book stock synchronized to physical count.');
  };

  // Phase 5 Handlers
  const handleCreateSalesInvoice = (e: React.FormEvent) => {
    e.preventDefault();
    setInvFormError(null);

    const targetCustomer = parties.find(p => p.id === invCustId) || parties[0];
    const targetMaterial = materials.find(m => m.id === invMatId) || materials[1];

    const qty = parseFloat(invQty) || 0;
    const rate = parseFloat(invRate) || 0;
    const gstRate = parseFloat(invGstPercent) || 5;

    const taxable = qty * rate;
    let cgst = 0;
    let sgst = 0;
    let igst = 0;

    if (invIsInterstate) {
      igst = (taxable * gstRate) / 100;
    } else {
      cgst = (taxable * (gstRate / 2)) / 100;
      sgst = (taxable * (gstRate / 2)) / 100;
    }

    const grandTotal = Math.round(taxable + cgst + sgst + igst);
    const roundOff = grandTotal - (taxable + cgst + sgst + igst);

    // Credit limit warning
    const currentBal = parseFloat(targetCustomer.currentBalance || '0');
    const creditLim = parseFloat(targetCustomer.creditLimit || '0');
    if (creditLim > 0 && currentBal + grandTotal > creditLim) {
      alert(`⚠️ CREDIT LIMIT WARNING: Generating this invoice for ₹ ${grandTotal} will push ${targetCustomer.name}'s exposure to ₹ ${(currentBal + grandTotal).toFixed(2)}, exceeding approved credit limit of ₹ ${creditLim.toFixed(2)}!`);
    }

    const invoiceNumber = `INV/26-27/${String(invoices.length + 1).padStart(4, '0')}`;
    const invDueDate = new Date(invDate);
    invDueDate.setDate(invDueDate.getDate() + (targetCustomer.creditDays || 30));

    const newInvoice: SalesInvoiceDto = {
      id: Math.random().toString(),
      companyId: '50000000-0000-0000-0000-000000000001',
      invoiceNumber,
      invoiceDate: invDate,
      dueDate: invDueDate.toISOString().split('T')[0],
      customerPartyId: targetCustomer.id,
      customerName: targetCustomer.name,
      customerGstin: targetCustomer.gstin,
      placeOfSupply: invIsInterstate ? '36-Telangana' : '37-Andhra Pradesh',
      isInterstate: invIsInterstate,
      vehicleNumber: invVehicle.trim().toUpperCase(),
      driverName: invDriver.trim(),
      destinationSite: invDestination.trim(),
      ewayBillNumber: invEway.trim() || undefined,
      subtotalTaxable: parseFloat(taxable.toFixed(2)),
      cgstAmount: parseFloat(cgst.toFixed(2)),
      sgstAmount: parseFloat(sgst.toFixed(2)),
      igstAmount: parseFloat(igst.toFixed(2)),
      totalTaxAmount: parseFloat((cgst + sgst + igst).toFixed(2)),
      roundOff: parseFloat(roundOff.toFixed(2)),
      grandTotal,
      paidAmount: 0,
      balanceAmount: grandTotal,
      paymentStatus: InvoicePaymentStatus.UNPAID,
      creditDays: targetCustomer.creditDays || 30,
      status: 'POSTED',
      lines: [
        {
          id: Math.random().toString(),
          materialId: targetMaterial.id,
          materialName: targetMaterial.name,
          hsnCode: targetMaterial.hsnCode,
          quantity: qty,
          uom: 'Tonne',
          unitRate: rate,
          taxableAmount: parseFloat(taxable.toFixed(2)),
          cgstRate: invIsInterstate ? 0 : gstRate / 2,
          cgstAmount: parseFloat(cgst.toFixed(2)),
          sgstRate: invIsInterstate ? 0 : gstRate / 2,
          sgstAmount: parseFloat(sgst.toFixed(2)),
          igstRate: invIsInterstate ? gstRate : 0,
          igstAmount: parseFloat(igst.toFixed(2)),
          totalAmount: grandTotal
        }
      ],
      createdAt: new Date().toISOString()
    };

    setInvoices([newInvoice, ...invoices]);
    alert(`GST Sales Invoice ${invoiceNumber} posted! Grand Total: ₹ ${grandTotal.toLocaleString('en-IN')}. Due on ${newInvoice.dueDate}.`);
  };

  const handleCreateDeliveryChallan = (e: React.FormEvent) => {
    e.preventDefault();
    setChFormError(null);

    const gross = parseFloat(chGross) || 0;
    const tare = parseFloat(chTare) || 0;

    if (tare >= gross) {
      setChFormError('Tare weight must be strictly less than Gross weight');
      return;
    }

    const net = gross - tare;
    const targetCustomer = parties.find(p => p.id === chCustId) || parties[0];
    const targetMaterial = materials.find(m => m.id === chMatId) || materials[1];

    const currentStock = stockBalances.find(s => s.materialId === targetMaterial.id)?.currentStock || 0;
    if (net > currentStock) {
      setChFormError(`Insufficient stock for ${targetMaterial.name}! Available: ${currentStock} MT, Requested dispatch: ${net.toFixed(3)} MT`);
      return;
    }

    const challanNumber = `DC/26-27/${String(challans.length + 1).padStart(4, '0')}`;

    const newChallan: DeliveryChallanDto = {
      id: Math.random().toString(),
      companyId: '50000000-0000-0000-0000-000000000001',
      challanNumber,
      dispatchDate: new Date().toISOString().split('T')[0],
      customerPartyId: targetCustomer.id,
      customerName: targetCustomer.name,
      vehicleNumber: chVehicle.trim().toUpperCase(),
      driverName: chDriver.trim(),
      destinationSite: chDestination.trim(),
      materialId: targetMaterial.id,
      materialName: targetMaterial.name,
      quantityDispatchedMt: parseFloat(net.toFixed(3)),
      grossWeightMt: parseFloat(gross.toFixed(3)),
      tareWeightMt: parseFloat(tare.toFixed(3)),
      netWeightMt: parseFloat(net.toFixed(3)),
      status: 'DISPATCHED',
      idempotencyKey: `idemp-ui-${Date.now()}`,
      createdAt: new Date().toISOString()
    };

    setChallans([newChallan, ...challans]);

    // Atomic Stock Decrement
    setStockBalances(prev => prev.map(sb => {
      if (sb.materialId === targetMaterial.id) {
        return { ...sb, currentStock: parseFloat((sb.currentStock - net).toFixed(3)) };
      }
      return sb;
    }));

    alert(`Outward Delivery Challan ${challanNumber} generated. Net ${net.toFixed(3)} MT dispatched. Finished stock decremented.`);
  };

  // Phase 6 Handlers
  const handleCreatePurchaseBill = (e: React.FormEvent) => {
    e.preventDefault();
    setPurFormError(null);

    const supplier = parties.find(p => p.id === purSupplierId) || parties[0];
    const material = materials.find(m => m.id === purMatId) || materials[1];

    const qty = parseFloat(purQty) || 0;
    const rate = parseFloat(purRate) || 0;
    const gstRate = parseFloat(purGstPercent) || 0;

    const taxable = qty * rate;
    const cgst = (taxable * (gstRate / 2)) / 100;
    const sgst = (taxable * (gstRate / 2)) / 100;
    const grandTotal = Math.round(taxable + cgst + sgst);
    const roundOff = grandTotal - (taxable + cgst + sgst);

    const billNumber = `PUR/26-27/${String(purchaseBills.length + 1).padStart(4, '0')}`;
    const dDate = new Date(purBillDate);
    dDate.setDate(dDate.getDate() + (parseInt(purCreditDays, 10) || 15));

    const newBill: PurchaseBillDto = {
      id: Math.random().toString(),
      companyId: '50000000-0000-0000-0000-000000000001',
      billNumber,
      supplierInvoiceNumber: purInvoiceNo.trim(),
      supplierInvoiceDate: purInvoiceDate,
      billDate: purBillDate,
      dueDate: dDate.toISOString().split('T')[0],
      supplierPartyId: supplier.id,
      supplierName: supplier.name,
      supplierGstin: supplier.gstin,
      isInterstate: false,
      inwardSlipId: purInwardSlipId.trim() || undefined,
      subtotalTaxable: parseFloat(taxable.toFixed(2)),
      cgstAmount: parseFloat(cgst.toFixed(2)),
      sgstAmount: parseFloat(sgst.toFixed(2)),
      igstAmount: 0.0,
      totalTaxAmount: parseFloat((cgst + sgst).toFixed(2)),
      roundOff: parseFloat(roundOff.toFixed(2)),
      grandTotal,
      paidAmount: 0.0,
      balanceAmount: grandTotal,
      paymentStatus: 'UNPAID',
      creditDays: parseInt(purCreditDays, 10) || 15,
      status: 'POSTED',
      lines: [
        {
          id: Math.random().toString(),
          materialId: material.id,
          materialName: material.name,
          hsnCode: material.hsnCode,
          quantity: qty,
          uom: material.baseUom,
          unitRate: rate,
          taxableAmount: parseFloat(taxable.toFixed(2)),
          cgstRate: gstRate / 2,
          cgstAmount: parseFloat(cgst.toFixed(2)),
          sgstRate: gstRate / 2,
          sgstAmount: parseFloat(sgst.toFixed(2)),
          igstRate: 0.0,
          igstAmount: 0.0,
          totalAmount: grandTotal
        }
      ],
      createdAt: new Date().toISOString()
    };

    setPurchaseBills([newBill, ...purchaseBills]);

    // If diesel purchase, update fuel stock
    if (material.name.toLowerCase().includes('diesel')) {
      setStockBalances(prev => prev.map(sb => {
        if (sb.materialId === material.id) {
          return { ...sb, currentStock: parseFloat((sb.currentStock + qty).toFixed(2)) };
        }
        return sb;
      }));
    }

    alert(`Purchase Bill ${billNumber} posted for ${supplier.name}. Total: ₹ ${grandTotal.toLocaleString('en-IN')}. Due on ${newBill.dueDate}.`);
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
          ) : activeTab === 'production' ? (
            /* CRUSHING PRODUCTION ENGINE SCREEN (Phase 4 Deliverable) */
            <div className="space-y-6 max-w-7xl mx-auto">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-navy-800">Crushing Production Run Engine</h2>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Atomic boulder input deduction, multi-grade aggregate stockpile increments, process loss & yield % calculation
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Production Form */}
                <div className="lg:col-span-2 bg-white rounded-lg shadow-sm border border-qbgray-border p-5">
                  <h3 className="text-sm font-bold text-navy-800 mb-4 flex items-center gap-2">
                    <Factory className="w-4 h-4 text-qbblue" />
                    Record Crushing Production Run (Atomic Inventory Update)
                  </h3>

                  {prodFormError && (
                    <div className="mb-4 p-3 bg-red-50 border border-qbdanger text-qbdanger rounded text-xs flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{prodFormError}</span>
                    </div>
                  )}

                  <form onSubmit={handleCreateProductionRun} className="space-y-4 text-xs">
                    <div className="grid grid-cols-4 gap-3">
                      <div>
                        <label className="block font-medium text-gray-700 mb-1">Production Date</label>
                        <input
                          type="date"
                          value={prodDate}
                          onChange={(e) => setProdDate(e.target.value)}
                          required
                          className="w-full px-2 py-1.5 border rounded focus:outline-none focus:border-qbblue"
                        />
                      </div>
                      <div>
                        <label className="block font-medium text-gray-700 mb-1">Shift</label>
                        <select
                          value={prodShift}
                          onChange={(e) => setProdShift(e.target.value as any)}
                          className="w-full px-2 py-1.5 border rounded focus:outline-none focus:border-qbblue font-semibold"
                        >
                          <option value="Day">Day Shift</option>
                          <option value="Night">Night Shift</option>
                          <option value="General">General Shift</option>
                        </select>
                      </div>
                      <div>
                        <label className="block font-medium text-gray-700 mb-1">Machine Run Hours</label>
                        <input
                          type="number"
                          step="0.1"
                          value={prodHours}
                          onChange={(e) => setProdHours(e.target.value)}
                          required
                          className="w-full px-2 py-1.5 border rounded focus:outline-none focus:border-qbblue"
                        />
                      </div>
                      <div>
                        <label className="block font-medium text-gray-700 mb-1">Electricity (kWh)</label>
                        <input
                          type="number"
                          value={prodKwh}
                          onChange={(e) => setProdKwh(e.target.value)}
                          className="w-full px-2 py-1.5 border rounded focus:outline-none focus:border-qbblue"
                        />
                      </div>
                    </div>

                    <div className="p-3 bg-amber-50 rounded border border-amber-200">
                      <label className="block font-bold text-amber-900 mb-1 flex items-center justify-between">
                        <span>Raw Boulders (ROM) Consumed (MT)</span>
                        <span className="text-[11px] font-normal text-amber-700">
                          Current Stockpile: {stockBalances.find(s => s.materialId === '80000000-0000-0000-0000-000000000001')?.currentStock || 0} MT
                        </span>
                      </label>
                      <input
                        type="number"
                        step="0.01"
                        value={prodRawInput}
                        onChange={(e) => setProdRawInput(e.target.value)}
                        required
                        className="w-full px-3 py-2 border rounded bg-white font-mono font-bold text-sm text-navy-800 focus:outline-none focus:border-qbblue"
                      />
                    </div>

                    <div>
                      <h4 className="font-bold text-gray-700 mb-2 uppercase tracking-wider text-[11px]">
                        Multi-Grade Finished Goods Output (MT)
                      </h4>
                      <div className="grid grid-cols-4 gap-3">
                        <div>
                          <label className="block text-gray-600 mb-1">40mm Aggregate</label>
                          <input
                            type="number"
                            step="0.01"
                            value={prodOut40mm}
                            onChange={(e) => setProdOut40mm(e.target.value)}
                            className="w-full px-2 py-1.5 border rounded focus:outline-none focus:border-qbblue"
                          />
                        </div>
                        <div>
                          <label className="block text-gray-600 mb-1">20mm Aggregate</label>
                          <input
                            type="number"
                            step="0.01"
                            value={prodOut20mm}
                            onChange={(e) => setProdOut20mm(e.target.value)}
                            className="w-full px-2 py-1.5 border rounded focus:outline-none focus:border-qbblue"
                          />
                        </div>
                        <div>
                          <label className="block text-gray-600 mb-1">10mm Chips</label>
                          <input
                            type="number"
                            step="0.01"
                            value={prodOut10mm}
                            onChange={(e) => setProdOut10mm(e.target.value)}
                            className="w-full px-2 py-1.5 border rounded focus:outline-none focus:border-qbblue"
                          />
                        </div>
                        <div>
                          <label className="block text-gray-600 mb-1">M-Sand (Zone II)</label>
                          <input
                            type="number"
                            step="0.01"
                            value={prodOutMsand}
                            onChange={(e) => setProdOutMsand(e.target.value)}
                            className="w-full px-2 py-1.5 border rounded focus:outline-none focus:border-qbblue"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Live Yield & Loss Invariant Preview */}
                    {(() => {
                      const inp = parseFloat(prodRawInput) || 0;
                      const tot = (parseFloat(prodOut40mm) || 0) + (parseFloat(prodOut20mm) || 0) + (parseFloat(prodOut10mm) || 0) + (parseFloat(prodOutMsand) || 0);
                      const loss = inp > 0 ? inp - tot : 0;
                      const yld = inp > 0 ? (tot / inp) * 100 : 0;
                      const isAbnormal = yld < 90 && inp > 0;
                      return (
                        <div className="space-y-3">
                          <div className="p-3 bg-gray-50 border rounded flex items-center justify-between">
                            <div>
                              <span className="text-gray-500">Total Output: </span>
                              <strong className="text-navy-800">{tot.toFixed(2)} MT</strong>
                            </div>
                            <div>
                              <span className="text-gray-500">Process Loss: </span>
                              <strong className="text-gray-700">{loss.toFixed(2)} MT</strong>
                            </div>
                            <div>
                              <span className="text-gray-500">Calculated Yield: </span>
                              <strong className={isAbnormal ? 'text-qbdanger' : 'text-emerald-700'}>
                                {yld.toFixed(2)}%
                              </strong>
                            </div>
                          </div>

                          {isAbnormal && (
                            <div className="p-2.5 bg-amber-50 border border-amber-300 rounded text-amber-800 text-[11px] flex items-center gap-2">
                              <AlertTriangle className="w-4 h-4 shrink-0 text-amber-600" />
                              <span>
                                <strong>Abnormal Yield Warning:</strong> Production yield is below 90% (process loss &gt; 10%). An automated audit alert will be flagged on submission.
                              </span>
                            </div>
                          )}
                        </div>
                      );
                    })()}

                    <button
                      type="submit"
                      disabled={isFyLocked}
                      className="w-full py-2.5 bg-qbblue hover:bg-qbblue-light text-white font-semibold rounded shadow flex items-center justify-center gap-2 disabled:bg-gray-400"
                    >
                      <Factory className="w-4 h-4" />
                      Post Crushing Run & Update Stockpiles
                    </button>
                  </form>
                </div>

                {/* Crushing Summary KPI */}
                <div className="space-y-4">
                  <div className="bg-white rounded-lg shadow-sm border border-qbgray-border p-4">
                    <h3 className="text-xs font-bold text-navy-800 uppercase tracking-wider mb-3">
                      Crusher Plant Efficiency Status
                    </h3>
                    <div className="space-y-3 text-xs">
                      <div className="flex justify-between border-b pb-2">
                        <span className="text-gray-500">Crushing Unit:</span>
                        <span className="font-semibold text-navy-800">Primary Plant (250 TPH)</span>
                      </div>
                      <div className="flex justify-between border-b pb-2">
                        <span className="text-gray-500">Target Yield Standard:</span>
                        <span className="font-semibold text-emerald-700">92.0% – 95.0%</span>
                      </div>
                      <div className="flex justify-between border-b pb-2">
                        <span className="text-gray-500">Abnormal Loss Alert:</span>
                        <span className="font-semibold text-qbdanger">&lt; 90.0% Yield</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Atomic Stock Guarantee:</span>
                        <span className="text-emerald-700 font-medium">Postgres Transaction</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Completed Production Runs Register */}
              <div className="bg-white rounded-lg shadow-sm border border-qbgray-border p-5">
                <h3 className="text-sm font-bold text-navy-800 mb-3">Recent Crushing Production Runs</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left">
                    <thead className="bg-gray-50 text-gray-600 font-semibold border-b">
                      <tr>
                        <th className="py-2.5 px-3">Run Number</th>
                        <th className="py-2.5 px-3">Date</th>
                        <th className="py-2.5 px-3">Shift</th>
                        <th className="py-2.5 px-3">Machine Hrs</th>
                        <th className="py-2.5 px-3 text-right">Raw Boulder (MT)</th>
                        <th className="py-2.5 px-3 text-right">Finished Goods (MT)</th>
                        <th className="py-2.5 px-3 text-right">Process Loss</th>
                        <th className="py-2.5 px-3 text-right">Yield %</th>
                        <th className="py-2.5 px-3 text-center">Quality Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {productionRuns.map((r) => (
                        <tr key={r.id} className="hover:bg-gray-50">
                          <td className="py-2.5 px-3 font-semibold text-qbblue">{r.runNumber}</td>
                          <td className="py-2.5 px-3">{r.runDate}</td>
                          <td className="py-2.5 px-3">{r.shift}</td>
                          <td className="py-2.5 px-3">{r.machineHours} hrs</td>
                          <td className="py-2.5 px-3 text-right font-medium text-amber-900">{r.rawMaterialConsumedMt.toFixed(2)} MT</td>
                          <td className="py-2.5 px-3 text-right font-medium text-navy-800">{r.totalFinishedGoodsMt.toFixed(2)} MT</td>
                          <td className="py-2.5 px-3 text-right text-gray-600">{r.processLossMt.toFixed(2)} MT</td>
                          <td className="py-2.5 px-3 text-right font-bold text-emerald-700">{r.yieldPercentage.toFixed(2)}%</td>
                          <td className="py-2.5 px-3 text-center">
                            {r.abnormalYieldFlag ? (
                              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-red-100 text-qbdanger">
                                Abnormal Yield
                              </span>
                            ) : (
                              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800">
                                Optimal
                              </span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          ) : activeTab === 'inventory' ? (
            /* INVENTORY & WEIGHBRIDGE MANAGEMENT SCREEN (Phase 4 Deliverable) */
            <div className="space-y-6 max-w-7xl mx-auto">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-navy-800">Inventory & Stockpile Management</h2>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Weighbridge Raw Material Inward, Stockpile Balances, Physical Stock Verification & Diesel Issues
                  </p>
                </div>
              </div>

              {/* Sub-Tabs */}
              <div className="flex border-b border-qbgray-border space-x-6 text-xs font-semibold text-gray-500">
                <button
                  onClick={() => setInventorySubTab('stocks')}
                  className={`pb-2 transition ${
                    inventorySubTab === 'stocks'
                      ? 'border-b-2 border-qbblue text-qbblue'
                      : 'hover:text-gray-800'
                  }`}
                >
                  Current Stockpile Balances
                </button>
                <button
                  onClick={() => setInventorySubTab('inward')}
                  className={`pb-2 transition ${
                    inventorySubTab === 'inward'
                      ? 'border-b-2 border-qbblue text-qbblue'
                      : 'hover:text-gray-800'
                  }`}
                >
                  Raw Boulder Inward Weighbridge
                </button>
                <button
                  onClick={() => setInventorySubTab('verification')}
                  className={`pb-2 transition ${
                    inventorySubTab === 'verification'
                      ? 'border-b-2 border-qbblue text-qbblue'
                      : 'hover:text-gray-800'
                  }`}
                >
                  Physical Stock Audit Verification
                </button>
                <button
                  onClick={() => setInventorySubTab('diesel')}
                  className={`pb-2 transition ${
                    inventorySubTab === 'diesel'
                      ? 'border-b-2 border-qbblue text-qbblue'
                      : 'hover:text-gray-800'
                  }`}
                >
                  Diesel & Consumables Issue
                </button>
              </div>

              {/* Stockpile Balances Sub-Tab */}
              {inventorySubTab === 'stocks' && (
                <div className="bg-white rounded-lg shadow-sm border border-qbgray-border p-5">
                  <h3 className="text-sm font-bold text-navy-800 mb-3">Live Stockpile Levels</h3>
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs text-left">
                      <thead className="bg-gray-50 text-gray-600 font-semibold border-b">
                        <tr>
                          <th className="py-2.5 px-3">Material Name</th>
                          <th className="py-2.5 px-3">Category</th>
                          <th className="py-2.5 px-3 text-right">Current Stock</th>
                          <th className="py-2.5 px-3">Unit (UOM)</th>
                          <th className="py-2.5 px-3 text-right">Reorder Level</th>
                          <th className="py-2.5 px-3 text-center">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {stockBalances.map((sb) => (
                          <tr key={sb.id} className="hover:bg-gray-50">
                            <td className="py-2.5 px-3 font-semibold text-navy-800">{sb.materialName}</td>
                            <td className="py-2.5 px-3">
                              <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-gray-100 text-gray-700">
                                {sb.category}
                              </span>
                            </td>
                            <td className="py-2.5 px-3 text-right font-mono font-bold text-navy-800">
                              {sb.currentStock.toFixed(3)}
                            </td>
                            <td className="py-2.5 px-3 font-semibold text-qbblue">{sb.uom}</td>
                            <td className="py-2.5 px-3 text-right text-gray-500">{sb.reorderLevel.toFixed(3)}</td>
                            <td className="py-2.5 px-3 text-center">
                              {sb.currentStock <= sb.reorderLevel ? (
                                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-800">
                                  Reorder Alert
                                </span>
                              ) : (
                                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800">
                                  Optimal Stock
                                </span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Inward Weighbridge Sub-Tab */}
              {inventorySubTab === 'inward' && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Inward Form */}
                  <div className="lg:col-span-2 bg-white rounded-lg shadow-sm border border-qbgray-border p-5">
                    <h3 className="text-sm font-bold text-navy-800 mb-4 flex items-center gap-2">
                      <Scale className="w-4 h-4 text-qbblue" />
                      Issue Raw Material Inward Weighbridge Slip (Gross - Tare = Net)
                    </h3>

                    {inwFormError && (
                      <div className="mb-4 p-3 bg-red-50 border border-qbdanger text-qbdanger rounded text-xs flex items-center gap-2">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>{inwFormError}</span>
                      </div>
                    )}

                    <form onSubmit={handleCreateInward} className="space-y-4 text-xs">
                      <div className="grid grid-cols-3 gap-3">
                        <div>
                          <label className="block font-medium text-gray-700 mb-1">Vehicle Number</label>
                          <input
                            type="text"
                            value={inwVehicle}
                            onChange={(e) => setInwVehicle(e.target.value)}
                            required
                            placeholder="e.g. AP39TY1234"
                            className="w-full px-2 py-1.5 border rounded focus:outline-none focus:border-qbblue uppercase font-mono"
                          />
                        </div>
                        <div>
                          <label className="block font-medium text-gray-700 mb-1">Driver Name</label>
                          <input
                            type="text"
                            value={inwDriver}
                            onChange={(e) => setInwDriver(e.target.value)}
                            placeholder="e.g. K. Subba Rao"
                            className="w-full px-2 py-1.5 border rounded focus:outline-none focus:border-qbblue"
                          />
                        </div>
                        <div>
                          <label className="block font-medium text-gray-700 mb-1">Pit / Quarry Source</label>
                          <input
                            type="text"
                            value={inwSupplier}
                            onChange={(e) => setInwSupplier(e.target.value)}
                            className="w-full px-2 py-1.5 border rounded focus:outline-none focus:border-qbblue"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-3 p-3 bg-gray-50 rounded border">
                        <div>
                          <label className="block font-medium text-gray-700 mb-1">Gross Weight (MT)</label>
                          <input
                            type="number"
                            step="0.01"
                            value={inwGross}
                            onChange={(e) => setInwGross(e.target.value)}
                            required
                            className="w-full px-2 py-1.5 border rounded focus:outline-none focus:border-qbblue font-mono font-bold"
                          />
                        </div>
                        <div>
                          <label className="block font-medium text-gray-700 mb-1">Tare Weight (MT)</label>
                          <input
                            type="number"
                            step="0.01"
                            value={inwTare}
                            onChange={(e) => setInwTare(e.target.value)}
                            required
                            className="w-full px-2 py-1.5 border rounded focus:outline-none focus:border-qbblue font-mono font-bold"
                          />
                        </div>
                        <div>
                          <label className="block font-medium text-gray-700 mb-1">Calculated Net (MT)</label>
                          <div className="w-full px-2 py-1.5 bg-blue-50 border border-blue-200 rounded font-mono font-bold text-qbblue text-sm">
                            {Math.max(0, (parseFloat(inwGross) || 0) - (parseFloat(inwTare) || 0)).toFixed(3)} MT
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block font-medium text-gray-700 mb-1">Mines Royalty Permit No</label>
                          <input
                            type="text"
                            value={inwRoyalty}
                            onChange={(e) => setInwRoyalty(e.target.value)}
                            className="w-full px-2 py-1.5 border rounded focus:outline-none focus:border-qbblue uppercase"
                          />
                        </div>
                        <div>
                          <label className="block font-medium text-gray-700 mb-1">Transit Pass / e-Permit No</label>
                          <input
                            type="text"
                            value={inwTransit}
                            onChange={(e) => setInwTransit(e.target.value)}
                            className="w-full px-2 py-1.5 border rounded focus:outline-none focus:border-qbblue uppercase"
                          />
                        </div>
                      </div>

                      <button
                        type="submit"
                        disabled={isFyLocked}
                        className="w-full py-2.5 bg-qbblue hover:bg-qbblue-light text-white font-semibold rounded shadow flex items-center justify-center gap-2 disabled:bg-gray-400"
                      >
                        <Scale className="w-4 h-4" />
                        Print & Post Inward Weighbridge Slip
                      </button>
                    </form>
                  </div>

                  {/* Quick Instructions */}
                  <div className="bg-white rounded-lg shadow-sm border border-qbgray-border p-4 space-y-3">
                    <h3 className="text-xs font-bold text-navy-800 uppercase tracking-wider">
                      Weighbridge Operation Rules
                    </h3>
                    <ul className="text-xs text-gray-600 space-y-2 list-disc pl-4">
                      <li>Gross weight measured on vehicle entry; Tare on exit.</li>
                      <li>Net weight automatically computed: <code>Gross - Tare</code>.</li>
                      <li>Adds strictly to Raw Boulder (ROM) stockpile.</li>
                      <li>Royalty permit number recorded for Department of Mines inspection.</li>
                    </ul>
                  </div>
                </div>
              )}

              {/* Physical Stock Audit Verification Sub-Tab */}
              {inventorySubTab === 'verification' && (
                <div className="space-y-6">
                  <div className="bg-white rounded-lg shadow-sm border border-qbgray-border p-5">
                    <h3 className="text-sm font-bold text-navy-800 mb-3 flex items-center gap-2">
                      <CheckSquare className="w-4 h-4 text-qbblue" />
                      Record Physical Stock Audit (Requires Super Admin Approval Before Affecting Official Books)
                    </h3>

                    {auditFormError && (
                      <div className="mb-4 p-3 bg-red-50 border border-qbdanger text-qbdanger rounded text-xs flex items-center gap-2">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>{auditFormError}</span>
                      </div>
                    )}

                    <form onSubmit={handleCreateStockAudit} className="grid grid-cols-4 gap-4 text-xs items-end">
                      <div>
                        <label className="block font-medium text-gray-700 mb-1">Stockpile Material</label>
                        <select
                          value={auditMatId}
                          onChange={(e) => setAuditMatId(e.target.value)}
                          className="w-full px-2 py-1.5 border rounded focus:outline-none focus:border-qbblue font-semibold"
                        >
                          {stockBalances.map(sb => (
                            <option key={sb.materialId} value={sb.materialId}>{sb.materialName}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block font-medium text-gray-700 mb-1">Audited Physical Stock (MT)</label>
                        <input
                          type="number"
                          step="0.01"
                          value={auditPhysicalStock}
                          onChange={(e) => setAuditPhysicalStock(e.target.value)}
                          required
                          className="w-full px-2 py-1.5 border rounded focus:outline-none focus:border-qbblue font-mono font-bold"
                        />
                      </div>
                      <div>
                        <label className="block font-medium text-gray-700 mb-1">Survey Notes / Method</label>
                        <input
                          type="text"
                          value={auditNotes}
                          onChange={(e) => setAuditNotes(e.target.value)}
                          className="w-full px-2 py-1.5 border rounded focus:outline-none focus:border-qbblue"
                        />
                      </div>
                      <div>
                        <button
                          type="submit"
                          disabled={isFyLocked}
                          className="w-full py-1.5 bg-qbblue hover:bg-qbblue-light text-white font-semibold rounded shadow flex items-center justify-center gap-2"
                        >
                          Submit Physical Count
                        </button>
                      </div>
                    </form>
                  </div>

                  {/* Stock Counts Register */}
                  <div className="bg-white rounded-lg shadow-sm border border-qbgray-border p-5">
                    <h3 className="text-sm font-bold text-navy-800 mb-3">Physical Stock Count Audits & Approvals</h3>
                    <div className="overflow-x-auto">
                      <table className="w-full text-xs text-left">
                        <thead className="bg-gray-50 text-gray-600 font-semibold border-b">
                          <tr>
                            <th className="py-2.5 px-3">Audit Slip</th>
                            <th className="py-2.5 px-3">Date</th>
                            <th className="py-2.5 px-3">Material</th>
                            <th className="py-2.5 px-3 text-right">Book Stock (MT)</th>
                            <th className="py-2.5 px-3 text-right">Physical Stock (MT)</th>
                            <th className="py-2.5 px-3 text-right">Difference (MT)</th>
                            <th className="py-2.5 px-3 text-center">Audit Status</th>
                            <th className="py-2.5 px-3 text-center">Super Admin Action</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                          {stockCounts.map((sc) => (
                            <tr key={sc.id} className="hover:bg-gray-50">
                              <td className="py-2.5 px-3 font-semibold text-qbblue">{sc.countNumber}</td>
                              <td className="py-2.5 px-3">{sc.auditDate}</td>
                              <td className="py-2.5 px-3 font-medium text-navy-800">{sc.materialName}</td>
                              <td className="py-2.5 px-3 text-right font-mono">{sc.bookStockMt.toFixed(3)}</td>
                              <td className="py-2.5 px-3 text-right font-mono font-bold">{sc.physicalStockMt.toFixed(3)}</td>
                              <td className="py-2.5 px-3 text-right font-mono font-bold text-red-600">
                                {sc.differenceMt > 0 ? `+${sc.differenceMt.toFixed(3)}` : sc.differenceMt.toFixed(3)}
                              </td>
                              <td className="py-2.5 px-3 text-center">
                                <span
                                  className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                    sc.status === StockCountStatus.APPROVED
                                      ? 'bg-emerald-100 text-emerald-800'
                                      : 'bg-amber-100 text-amber-800'
                                  }`}
                                >
                                  {sc.status}
                                </span>
                              </td>
                              <td className="py-2.5 px-3 text-center">
                                {sc.status === StockCountStatus.PENDING_APPROVAL ? (
                                  <button
                                    onClick={() => handleApproveStockCount(sc.id)}
                                    className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded text-[11px] shadow"
                                  >
                                    Approve Adjustment
                                  </button>
                                ) : (
                                  <span className="text-gray-400 text-[11px]">Adjusted in Ledger</span>
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {/* Diesel Tracking Sub-Tab */}
              {inventorySubTab === 'diesel' && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Diesel Form */}
                  <div className="lg:col-span-1 bg-white rounded-lg shadow-sm border border-qbgray-border p-5">
                    <h3 className="text-sm font-bold text-navy-800 mb-4 flex items-center gap-2">
                      <Fuel className="w-4 h-4 text-qbblue" />
                      Issue Diesel to Equipment / Machinery
                    </h3>

                    {dslFormError && (
                      <div className="mb-4 p-3 bg-red-50 border border-qbdanger text-qbdanger rounded text-xs flex items-center gap-2">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>{dslFormError}</span>
                      </div>
                    )}

                    <form onSubmit={handleCreateDieselIssue} className="space-y-3 text-xs">
                      <div>
                        <label className="block font-medium text-gray-700 mb-1">Equipment / Machine Type</label>
                        <input
                          type="text"
                          value={dslEquipType}
                          onChange={(e) => setDslEquipType(e.target.value)}
                          required
                          className="w-full px-2 py-1.5 border rounded focus:outline-none focus:border-qbblue"
                        />
                      </div>
                      <div>
                        <label className="block font-medium text-gray-700 mb-1">Vehicle / Equipment ID</label>
                        <input
                          type="text"
                          value={dslEquipId}
                          onChange={(e) => setDslEquipId(e.target.value)}
                          required
                          className="w-full px-2 py-1.5 border rounded focus:outline-none focus:border-qbblue uppercase"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block font-medium text-gray-700 mb-1">Opening Meter</label>
                          <input
                            type="number"
                            value={dslMeterOpen}
                            onChange={(e) => setDslMeterOpen(e.target.value)}
                            className="w-full px-2 py-1.5 border rounded focus:outline-none focus:border-qbblue"
                          />
                        </div>
                        <div>
                          <label className="block font-medium text-gray-700 mb-1">Closing Meter</label>
                          <input
                            type="number"
                            value={dslMeterClose}
                            onChange={(e) => setDslMeterClose(e.target.value)}
                            className="w-full px-2 py-1.5 border rounded focus:outline-none focus:border-qbblue"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block font-medium text-gray-700 mb-1">Diesel Quantity (Litres)</label>
                        <input
                          type="number"
                          step="0.1"
                          value={dslQty}
                          onChange={(e) => setDslQty(e.target.value)}
                          required
                          className="w-full px-2 py-1.5 border rounded focus:outline-none focus:border-qbblue font-mono font-bold"
                        />
                      </div>
                      <div>
                        <label className="block font-medium text-gray-700 mb-1">Purpose / Work Area</label>
                        <input
                          type="text"
                          value={dslPurpose}
                          onChange={(e) => setDslPurpose(e.target.value)}
                          className="w-full px-2 py-1.5 border rounded focus:outline-none focus:border-qbblue"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={isFyLocked}
                        className="w-full py-2 bg-qbblue hover:bg-qbblue-light text-white font-semibold rounded shadow flex items-center justify-center gap-2 mt-2"
                      >
                        <Fuel className="w-4 h-4" /> Issue Diesel
                      </button>
                    </form>
                  </div>

                  {/* Diesel Logs Register */}
                  <div className="lg:col-span-2 bg-white rounded-lg shadow-sm border border-qbgray-border p-5">
                    <h3 className="text-sm font-bold text-navy-800 mb-3">Diesel Issue Log</h3>
                    <div className="overflow-x-auto">
                      <table className="w-full text-xs text-left">
                        <thead className="bg-gray-50 text-gray-600 font-semibold border-b">
                          <tr>
                            <th className="py-2.5 px-3">Slip No</th>
                            <th className="py-2.5 px-3">Date</th>
                            <th className="py-2.5 px-3">Equipment</th>
                            <th className="py-2.5 px-3">Vehicle ID</th>
                            <th className="py-2.5 px-3 text-right">Litres Issued</th>
                            <th className="py-2.5 px-3 text-right">Hours / Km</th>
                            <th className="py-2.5 px-3">Purpose</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                          {dieselLogs.map((d) => (
                            <tr key={d.id} className="hover:bg-gray-50">
                              <td className="py-2.5 px-3 font-semibold text-qbblue">{d.slipNumber}</td>
                              <td className="py-2.5 px-3">{d.issueDate}</td>
                              <td className="py-2.5 px-3 font-medium text-navy-800">{d.equipmentType}</td>
                              <td className="py-2.5 px-3 font-mono">{d.vehicleOrEquipmentId}</td>
                              <td className="py-2.5 px-3 text-right font-mono font-bold text-navy-800">{d.quantityLitres.toFixed(2)} L</td>
                              <td className="py-2.5 px-3 text-right text-gray-600">{d.hoursOrKmRun || 0}</td>
                              <td className="py-2.5 px-3 text-gray-500">{d.purpose || 'N/A'}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ) : activeTab === 'sales' ? (
            /* GST SALES BILLING & DISPATCH SCREEN (Phase 5 Deliverable) */
            <div className="space-y-6 max-w-7xl mx-auto">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-navy-800">Sales Invoicing & Outward Dispatch</h2>
                  <p className="text-xs text-gray-500 mt-0.5">
                    GST-compliant tax invoices (CGST/SGST/IGST), e-Way bill data, vehicle dispatch challans and finished stock deduction
                  </p>
                </div>
              </div>

              {/* Sub-Tabs */}
              <div className="flex border-b border-qbgray-border space-x-6 text-xs font-semibold text-gray-500">
                <button
                  onClick={() => setSalesSubTab('invoices')}
                  className={`pb-2 transition ${
                    salesSubTab === 'invoices'
                      ? 'border-b-2 border-qbblue text-qbblue'
                      : 'hover:text-gray-800'
                  }`}
                >
                  GST Sales Tax Invoices
                </button>
                <button
                  onClick={() => setSalesSubTab('dispatch')}
                  className={`pb-2 transition ${
                    salesSubTab === 'dispatch'
                      ? 'border-b-2 border-qbblue text-qbblue'
                      : 'hover:text-gray-800'
                  }`}
                >
                  Outward Delivery Challans (Dispatch)
                </button>
              </div>

              {/* Invoices Sub-Tab */}
              {salesSubTab === 'invoices' && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Invoice Form */}
                  <div className="lg:col-span-2 bg-white rounded-lg shadow-sm border border-qbgray-border p-5">
                    <h3 className="text-sm font-bold text-navy-800 mb-4 flex items-center gap-2">
                      <Receipt className="w-4 h-4 text-qbblue" />
                      Create Official GST Tax Invoice
                    </h3>

                    {invFormError && (
                      <div className="mb-4 p-3 bg-red-50 border border-qbdanger text-qbdanger rounded text-xs flex items-center gap-2">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>{invFormError}</span>
                      </div>
                    )}

                    <form onSubmit={handleCreateSalesInvoice} className="space-y-4 text-xs">
                      <div className="grid grid-cols-3 gap-3">
                        <div>
                          <label className="block font-medium text-gray-700 mb-1">Customer (Debtor)</label>
                          <select
                            value={invCustId}
                            onChange={(e) => setInvCustId(e.target.value)}
                            className="w-full px-2 py-1.5 border rounded focus:outline-none focus:border-qbblue font-semibold"
                          >
                            {parties.filter(p => p.partyType === PartyType.CUSTOMER).map(c => (
                              <option key={c.id} value={c.id}>{c.name}</option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className="block font-medium text-gray-700 mb-1">Invoice Date</label>
                          <input
                            type="date"
                            value={invDate}
                            onChange={(e) => setInvDate(e.target.value)}
                            required
                            className="w-full px-2 py-1.5 border rounded focus:outline-none focus:border-qbblue"
                          />
                        </div>
                        <div>
                          <label className="block font-medium text-gray-700 mb-1">Vehicle Number</label>
                          <input
                            type="text"
                            value={invVehicle}
                            onChange={(e) => setInvVehicle(e.target.value)}
                            required
                            className="w-full px-2 py-1.5 border rounded focus:outline-none focus:border-qbblue uppercase font-mono"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-3">
                        <div>
                          <label className="block font-medium text-gray-700 mb-1">Driver Name</label>
                          <input
                            type="text"
                            value={invDriver}
                            onChange={(e) => setInvDriver(e.target.value)}
                            className="w-full px-2 py-1.5 border rounded focus:outline-none focus:border-qbblue"
                          />
                        </div>
                        <div>
                          <label className="block font-medium text-gray-700 mb-1">Destination Project Site</label>
                          <input
                            type="text"
                            value={invDestination}
                            onChange={(e) => setInvDestination(e.target.value)}
                            required
                            className="w-full px-2 py-1.5 border rounded focus:outline-none focus:border-qbblue"
                          />
                        </div>
                        <div>
                          <label className="block font-medium text-gray-700 mb-1">e-Way Bill No (Optional)</label>
                          <input
                            type="text"
                            value={invEway}
                            onChange={(e) => setInvEway(e.target.value)}
                            className="w-full px-2 py-1.5 border rounded focus:outline-none focus:border-qbblue font-mono"
                          />
                        </div>
                      </div>

                      <div className="p-3 bg-gray-50 rounded border">
                        <div className="grid grid-cols-4 gap-3">
                          <div>
                            <label className="block font-medium text-gray-700 mb-1">Stone Product</label>
                            <select
                              value={invMatId}
                              onChange={(e) => setInvMatId(e.target.value)}
                              className="w-full px-2 py-1.5 border rounded focus:outline-none focus:border-qbblue font-semibold"
                            >
                              {materials.map(m => (
                                <option key={m.id} value={m.id}>{m.name}</option>
                              ))}
                            </select>
                          </div>
                          <div>
                            <label className="block font-medium text-gray-700 mb-1">Quantity (MT)</label>
                            <input
                              type="number"
                              step="0.01"
                              value={invQty}
                              onChange={(e) => setInvQty(e.target.value)}
                              required
                              className="w-full px-2 py-1.5 border rounded focus:outline-none focus:border-qbblue font-mono font-bold"
                            />
                          </div>
                          <div>
                            <label className="block font-medium text-gray-700 mb-1">Rate (₹ / MT)</label>
                            <input
                              type="number"
                              step="0.01"
                              value={invRate}
                              onChange={(e) => setInvRate(e.target.value)}
                              required
                              className="w-full px-2 py-1.5 border rounded focus:outline-none focus:border-qbblue font-mono font-bold"
                            />
                          </div>
                          <div>
                            <label className="block font-medium text-gray-700 mb-1">GST Rate (%)</label>
                            <select
                              value={invGstPercent}
                              onChange={(e) => setInvGstPercent(e.target.value)}
                              className="w-full px-2 py-1.5 border rounded focus:outline-none focus:border-qbblue font-semibold"
                            >
                              <option value="5.0">5% (Crushed Stone / Aggregates)</option>
                              <option value="12.0">12%</option>
                              <option value="18.0">18%</option>
                              <option value="0.0">0% (Exempt)</option>
                            </select>
                          </div>
                        </div>

                        <div className="mt-3 flex items-center gap-2">
                          <input
                            type="checkbox"
                            id="interstateCheck"
                            checked={invIsInterstate}
                            onChange={(e) => setInvIsInterstate(e.target.checked)}
                            className="rounded text-qbblue"
                          />
                          <label htmlFor="interstateCheck" className="text-gray-700 text-xs font-medium">
                            Inter-State Supply (Levy 100% IGST instead of CGST + SGST)
                          </label>
                        </div>
                      </div>

                      {/* Live Calculation Preview */}
                      {(() => {
                        const q = parseFloat(invQty) || 0;
                        const r = parseFloat(invRate) || 0;
                        const gRate = parseFloat(invGstPercent) || 5;
                        const taxable = q * r;
                        const cgst = invIsInterstate ? 0 : (taxable * (gRate / 2)) / 100;
                        const sgst = invIsInterstate ? 0 : (taxable * (gRate / 2)) / 100;
                        const igst = invIsInterstate ? (taxable * gRate) / 100 : 0;
                        const total = Math.round(taxable + cgst + sgst + igst);
                        return (
                          <div className="p-3 bg-blue-50 border border-blue-200 rounded flex items-center justify-between">
                            <div>
                              <span className="text-gray-500">Taxable Value: </span>
                              <strong className="text-navy-800">₹ {taxable.toFixed(2)}</strong>
                            </div>
                            <div>
                              <span className="text-gray-500">{invIsInterstate ? 'IGST:' : 'CGST + SGST:'} </span>
                              <strong className="text-navy-800">₹ {(cgst + sgst + igst).toFixed(2)}</strong>
                            </div>
                            <div>
                              <span className="text-gray-500">Invoice Total: </span>
                              <strong className="text-lg font-bold text-qbblue">₹ {total.toLocaleString('en-IN')}</strong>
                            </div>
                          </div>
                        );
                      })()}

                      <button
                        type="submit"
                        disabled={isFyLocked}
                        className="w-full py-2.5 bg-qbblue hover:bg-qbblue-light text-white font-semibold rounded shadow flex items-center justify-center gap-2 disabled:bg-gray-400"
                      >
                        <Receipt className="w-4 h-4" />
                        Generate & Post GST Sales Tax Invoice
                      </button>
                    </form>
                  </div>

                  {/* Customer Credit Snapshot */}
                  <div className="space-y-4">
                    <div className="bg-white rounded-lg shadow-sm border border-qbgray-border p-4">
                      <h3 className="text-xs font-bold text-navy-800 uppercase tracking-wider mb-3">
                        Selected Customer Credit Status
                      </h3>
                      {(() => {
                        const cust = parties.find(p => p.id === invCustId) || parties[0];
                        return (
                          <div className="space-y-3 text-xs">
                            <div className="flex justify-between border-b pb-2">
                              <span className="text-gray-500">Customer Name:</span>
                              <span className="font-semibold text-navy-800">{cust.name}</span>
                            </div>
                            <div className="flex justify-between border-b pb-2">
                              <span className="text-gray-500">Approved Credit Limit:</span>
                              <span className="font-semibold text-navy-800">₹ {cust.creditLimit}</span>
                            </div>
                            <div className="flex justify-between border-b pb-2">
                              <span className="text-gray-500">Approved Credit Terms:</span>
                              <span className="font-semibold text-navy-800">{cust.creditDays} Days</span>
                            </div>
                            <div className="flex justify-between border-b pb-2">
                              <span className="text-gray-500">Current Outstanding:</span>
                              <span className="font-bold text-red-600">₹ {cust.currentBalance} {cust.balanceType}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-500">GSTIN:</span>
                              <span className="font-mono text-gray-700">{cust.gstin || 'Unregistered'}</span>
                            </div>
                          </div>
                        );
                      })()}
                    </div>
                  </div>
                </div>
              )}

              {/* Delivery Challans Sub-Tab */}
              {salesSubTab === 'dispatch' && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Challan Form */}
                  <div className="lg:col-span-1 bg-white rounded-lg shadow-sm border border-qbgray-border p-5">
                    <h3 className="text-sm font-bold text-navy-800 mb-4 flex items-center gap-2">
                      <Truck className="w-4 h-4 text-qbblue" />
                      Issue Outward Delivery Challan
                    </h3>

                    {chFormError && (
                      <div className="mb-4 p-3 bg-red-50 border border-qbdanger text-qbdanger rounded text-xs flex items-center gap-2">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>{chFormError}</span>
                      </div>
                    )}

                    <form onSubmit={handleCreateDeliveryChallan} className="space-y-3 text-xs">
                      <div>
                        <label className="block font-medium text-gray-700 mb-1">Customer</label>
                        <select
                          value={chCustId}
                          onChange={(e) => setChCustId(e.target.value)}
                          className="w-full px-2 py-1.5 border rounded focus:outline-none focus:border-qbblue font-semibold"
                        >
                          {parties.filter(p => p.partyType === PartyType.CUSTOMER).map(c => (
                            <option key={c.id} value={c.id}>{c.name}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block font-medium text-gray-700 mb-1">Vehicle Number</label>
                        <input
                          type="text"
                          value={chVehicle}
                          onChange={(e) => setChVehicle(e.target.value)}
                          required
                          className="w-full px-2 py-1.5 border rounded focus:outline-none focus:border-qbblue uppercase font-mono"
                        />
                      </div>
                      <div>
                        <label className="block font-medium text-gray-700 mb-1">Destination Site</label>
                        <input
                          type="text"
                          value={chDestination}
                          onChange={(e) => setChDestination(e.target.value)}
                          required
                          className="w-full px-2 py-1.5 border rounded focus:outline-none focus:border-qbblue"
                        />
                      </div>
                      <div>
                        <label className="block font-medium text-gray-700 mb-1">Material</label>
                        <select
                          value={chMatId}
                          onChange={(e) => setChMatId(e.target.value)}
                          className="w-full px-2 py-1.5 border rounded focus:outline-none focus:border-qbblue font-semibold"
                        >
                          {materials.map(m => (
                            <option key={m.id} value={m.id}>{m.name}</option>
                          ))}
                        </select>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block font-medium text-gray-700 mb-1">Gross (MT)</label>
                          <input
                            type="number"
                            step="0.01"
                            value={chGross}
                            onChange={(e) => setChGross(e.target.value)}
                            required
                            className="w-full px-2 py-1.5 border rounded focus:outline-none focus:border-qbblue font-mono font-bold"
                          />
                        </div>
                        <div>
                          <label className="block font-medium text-gray-700 mb-1">Tare (MT)</label>
                          <input
                            type="number"
                            step="0.01"
                            value={chTare}
                            onChange={(e) => setChTare(e.target.value)}
                            required
                            className="w-full px-2 py-1.5 border rounded focus:outline-none focus:border-qbblue font-mono font-bold"
                          />
                        </div>
                      </div>

                      <button
                        type="submit"
                        disabled={isFyLocked}
                        className="w-full py-2 bg-qbblue hover:bg-qbblue-light text-white font-semibold rounded shadow flex items-center justify-center gap-2 mt-2"
                      >
                        <Truck className="w-4 h-4" /> Issue Delivery Challan
                      </button>
                    </form>
                  </div>

                  {/* Challans Table */}
                  <div className="lg:col-span-2 bg-white rounded-lg shadow-sm border border-qbgray-border p-5">
                    <h3 className="text-sm font-bold text-navy-800 mb-3">Outward Dispatch Register</h3>
                    <div className="overflow-x-auto">
                      <table className="w-full text-xs text-left">
                        <thead className="bg-gray-50 text-gray-600 font-semibold border-b">
                          <tr>
                            <th className="py-2.5 px-3">Challan No</th>
                            <th className="py-2.5 px-3">Date</th>
                            <th className="py-2.5 px-3">Customer</th>
                            <th className="py-2.5 px-3">Vehicle</th>
                            <th className="py-2.5 px-3">Material</th>
                            <th className="py-2.5 px-3 text-right">Net Weight (MT)</th>
                            <th className="py-2.5 px-3 text-center">Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                          {challans.map((c) => (
                            <tr key={c.id} className="hover:bg-gray-50">
                              <td className="py-2.5 px-3 font-semibold text-qbblue">{c.challanNumber}</td>
                              <td className="py-2.5 px-3">{c.dispatchDate}</td>
                              <td className="py-2.5 px-3 font-medium text-navy-800">{c.customerName}</td>
                              <td className="py-2.5 px-3 font-mono">{c.vehicleNumber}</td>
                              <td className="py-2.5 px-3">{c.materialName}</td>
                              <td className="py-2.5 px-3 text-right font-mono font-bold text-navy-800">
                                {c.netWeightMt.toFixed(3)} MT
                              </td>
                              <td className="py-2.5 px-3 text-center">
                                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800">
                                  {c.status}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {/* Invoices Register Table */}
              <div className="bg-white rounded-lg shadow-sm border border-qbgray-border p-5">
                <h3 className="text-sm font-bold text-navy-800 mb-3">Posted GST Tax Invoices</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left">
                    <thead className="bg-gray-50 text-gray-600 font-semibold border-b">
                      <tr>
                        <th className="py-2.5 px-3">Invoice Number</th>
                        <th className="py-2.5 px-3">Date</th>
                        <th className="py-2.5 px-3">Due Date</th>
                        <th className="py-2.5 px-3">Customer Name</th>
                        <th className="py-2.5 px-3">Vehicle</th>
                        <th className="py-2.5 px-3 text-right">Taxable (₹)</th>
                        <th className="py-2.5 px-3 text-right">Tax (₹)</th>
                        <th className="py-2.5 px-3 text-right">Grand Total (₹)</th>
                        <th className="py-2.5 px-3 text-center">Payment Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {invoices.map((inv) => (
                        <tr key={inv.id} className="hover:bg-gray-50">
                          <td className="py-2.5 px-3 font-semibold text-qbblue">{inv.invoiceNumber}</td>
                          <td className="py-2.5 px-3">{inv.invoiceDate}</td>
                          <td className="py-2.5 px-3 text-gray-600">{inv.dueDate}</td>
                          <td className="py-2.5 px-3 font-medium text-navy-800">{inv.customerName}</td>
                          <td className="py-2.5 px-3 font-mono">{inv.vehicleNumber}</td>
                          <td className="py-2.5 px-3 text-right font-mono">₹ {inv.subtotalTaxable.toFixed(2)}</td>
                          <td className="py-2.5 px-3 text-right font-mono">₹ {inv.totalTaxAmount.toFixed(2)}</td>
                          <td className="py-2.5 px-3 text-right font-mono font-bold text-navy-800">
                            ₹ {inv.grandTotal.toFixed(2)}
                          </td>
                          <td className="py-2.5 px-3 text-center">
                            <span
                              className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                inv.paymentStatus === InvoicePaymentStatus.PAID
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : inv.paymentStatus === InvoicePaymentStatus.PARTIAL
                                  ? 'bg-blue-100 text-qbblue'
                                  : 'bg-amber-100 text-amber-800'
                              }`}
                            >
                              {inv.paymentStatus}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          ) : activeTab === 'outstanding' ? (
            /* DEBTOR AGEING & OVERDUE RECEIVABLES SCREEN (Phase 5 Deliverable) */
            <div className="space-y-6 max-w-7xl mx-auto">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-navy-800">Debtor Ageing & Outstanding Receivables</h2>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Customer bill-by-bill outstanding categorized into 0-30, 31-60, 61-90, and 90+ days ageing buckets
                  </p>
                </div>
              </div>

              {/* Ageing Summary KPIs */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-white p-4 rounded-lg shadow-sm border border-qbgray-border">
                  <div className="text-gray-500 text-xs font-medium">Total Receivables</div>
                  <div className="mt-2 text-2xl font-bold text-navy-800">₹ 7,65,000.00</div>
                  <p className="text-[11px] text-gray-500 mt-1">2 Active Customer Accounts</p>
                </div>

                <div className="bg-white p-4 rounded-lg shadow-sm border border-qbdanger/30 bg-red-50/20">
                  <div className="text-qbdanger text-xs font-medium flex items-center gap-1.5">
                    <AlertCircle className="w-4 h-4" /> Overdue (&gt; 30 Days)
                  </div>
                  <div className="mt-2 text-2xl font-bold text-qbdanger">₹ 5,80,000.00</div>
                  <p className="text-[11px] text-red-600 mt-1">7 Bills past credit terms</p>
                </div>

                <div className="bg-white p-4 rounded-lg shadow-sm border border-qbgray-border">
                  <div className="text-gray-500 text-xs font-medium">Critical (&gt; 90 Days)</div>
                  <div className="mt-2 text-2xl font-bold text-amber-700">₹ 1,00,000.00</div>
                  <p className="text-[11px] text-amber-600 mt-1">Immediate legal escalation</p>
                </div>

                <div className="bg-white p-4 rounded-lg shadow-sm border border-qbgray-border">
                  <div className="text-gray-500 text-xs font-medium">Credit Limit Breaches</div>
                  <div className="mt-2 text-2xl font-bold text-purple-700">1 Customer</div>
                  <p className="text-[11px] text-purple-600 mt-1">Navayuga Infra Projects</p>
                </div>
              </div>

              {/* Ageing Matrix Table */}
              <div className="bg-white rounded-lg shadow-sm border border-qbgray-border p-5">
                <h3 className="text-sm font-bold text-navy-800 mb-3">Customer Ageing Schedule</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left">
                    <thead className="bg-gray-50 text-gray-600 font-semibold border-b">
                      <tr>
                        <th className="py-2.5 px-3">Customer Name</th>
                        <th className="py-2.5 px-3">Credit Terms</th>
                        <th className="py-2.5 px-3 text-right">0–30 Days</th>
                        <th className="py-2.5 px-3 text-right">31–60 Days</th>
                        <th className="py-2.5 px-3 text-right">61–90 Days</th>
                        <th className="py-2.5 px-3 text-right">90+ Days</th>
                        <th className="py-2.5 px-3 text-right">Total Outstanding</th>
                        <th className="py-2.5 px-3 text-center">Risk Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {debtorAgeing.map((a) => (
                        <tr key={a.customerPartyId} className="hover:bg-gray-50">
                          <td className="py-2.5 px-3 font-semibold text-navy-800">
                            <div>{a.customerName}</div>
                            <div className="text-[10px] text-gray-500">Limit: ₹ {a.creditLimit.toLocaleString('en-IN')}</div>
                          </td>
                          <td className="py-2.5 px-3 font-medium text-gray-700">{a.creditDays} Days</td>
                          <td className="py-2.5 px-3 text-right font-mono">₹ {a.bucket0To30.toLocaleString('en-IN')}</td>
                          <td className="py-2.5 px-3 text-right font-mono font-medium text-amber-700">₹ {a.bucket31To60.toLocaleString('en-IN')}</td>
                          <td className="py-2.5 px-3 text-right font-mono font-medium text-red-600">₹ {a.bucket61To90.toLocaleString('en-IN')}</td>
                          <td className="py-2.5 px-3 text-right font-mono font-bold text-red-700">₹ {a.bucket90Plus.toLocaleString('en-IN')}</td>
                          <td className="py-2.5 px-3 text-right font-mono font-bold text-navy-800">
                            ₹ {a.totalOutstanding.toLocaleString('en-IN')}
                          </td>
                          <td className="py-2.5 px-3 text-center">
                            {a.isCreditLimitExceeded ? (
                              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-purple-100 text-purple-800">
                                Limit Exceeded
                              </span>
                            ) : a.isOverdue ? (
                              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-red-100 text-qbdanger">
                                Overdue Alert
                              </span>
                            ) : (
                              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800">
                                Current
                              </span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          ) : activeTab === 'purchases' ? (
            /* PURCHASES, INWARD LINKAGE & CREDITOR AGEING SCREEN (Phase 6 Deliverable) */
            <div className="space-y-6 max-w-7xl mx-auto">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-navy-800">Purchases, Payables & Inward Linkage</h2>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Supplier purchase billing, weighbridge slip linkage, fuel/spares inventory updates, and creditor ageing schedule
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setPurchasesSubTab('bills')}
                    className={`px-3 py-1.5 text-xs font-semibold rounded shadow-sm transition ${
                      purchasesSubTab === 'bills'
                        ? 'bg-qbblue text-white'
                        : 'bg-white border text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    Purchase Bills ({purchaseBills.length})
                  </button>
                  <button
                    onClick={() => setPurchasesSubTab('creditors')}
                    className={`px-3 py-1.5 text-xs font-semibold rounded shadow-sm transition ${
                      purchasesSubTab === 'creditors'
                        ? 'bg-qbblue text-white'
                        : 'bg-white border text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    Creditor Ageing Matrix
                  </button>
                  <button
                    onClick={() => setPurchasesSubTab('planner')}
                    className={`px-3 py-1.5 text-xs font-semibold rounded shadow-sm transition ${
                      purchasesSubTab === 'planner'
                        ? 'bg-qbblue text-white'
                        : 'bg-white border text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    Due-This-Week Planner ({dueThisWeek.length})
                  </button>
                </div>
              </div>

              {purchasesSubTab === 'bills' && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Record Purchase Bill Form */}
                  <div className="bg-white p-5 rounded-lg shadow-sm border border-qbgray-border">
                    <h3 className="text-sm font-bold text-navy-800 mb-3 flex items-center gap-2">
                      <ShoppingCart className="w-4 h-4 text-qbblue" />
                      Record Purchase Bill
                    </h3>

                    {purFormError && (
                      <div className="mb-3 p-2 bg-red-50 border border-qbdanger text-qbdanger rounded text-xs">
                        {purFormError}
                      </div>
                    )}

                    <form onSubmit={handleCreatePurchaseBill} className="space-y-3 text-xs">
                      <div>
                        <label className="block font-medium text-gray-700 mb-1">Supplier Party</label>
                        <select
                          value={purSupplierId}
                          onChange={(e) => setPurSupplierId(e.target.value)}
                          className="w-full px-2 py-1.5 border rounded focus:outline-none focus:border-qbblue"
                        >
                          {parties.map((p) => (
                            <option key={p.id} value={p.id}>
                              {p.name} ({p.type})
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block font-medium text-gray-700 mb-1">Supplier Inv #</label>
                          <input
                            type="text"
                            required
                            placeholder="INV-9812"
                            value={purInvoiceNo}
                            onChange={(e) => setPurInvoiceNo(e.target.value)}
                            className="w-full px-2 py-1.5 border rounded focus:outline-none focus:border-qbblue"
                          />
                        </div>
                        <div>
                          <label className="block font-medium text-gray-700 mb-1">Supplier Inv Date</label>
                          <input
                            type="date"
                            required
                            value={purInvoiceDate}
                            onChange={(e) => setPurInvoiceDate(e.target.value)}
                            className="w-full px-2 py-1.5 border rounded focus:outline-none focus:border-qbblue"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block font-medium text-gray-700 mb-1">Posting Date</label>
                          <input
                            type="date"
                            required
                            value={purBillDate}
                            onChange={(e) => setPurBillDate(e.target.value)}
                            className="w-full px-2 py-1.5 border rounded focus:outline-none focus:border-qbblue"
                          />
                        </div>
                        <div>
                          <label className="block font-medium text-gray-700 mb-1">Credit Terms (Days)</label>
                          <input
                            type="number"
                            min="0"
                            max="180"
                            value={purCreditDays}
                            onChange={(e) => setPurCreditDays(e.target.value)}
                            className="w-full px-2 py-1.5 border rounded focus:outline-none focus:border-qbblue"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block font-medium text-gray-700 mb-1">Material / Expense Item</label>
                        <select
                          value={purMatId}
                          onChange={(e) => setPurMatId(e.target.value)}
                          className="w-full px-2 py-1.5 border rounded focus:outline-none focus:border-qbblue"
                        >
                          {materials.map((m) => (
                            <option key={m.id} value={m.id}>
                              {m.name} ({m.baseUom}) - HSN: {m.hsnCode}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="grid grid-cols-3 gap-2">
                        <div>
                          <label className="block font-medium text-gray-700 mb-1">Quantity</label>
                          <input
                            type="number"
                            step="0.01"
                            required
                            value={purQty}
                            onChange={(e) => setPurQty(e.target.value)}
                            className="w-full px-2 py-1.5 border rounded focus:outline-none focus:border-qbblue"
                          />
                        </div>
                        <div>
                          <label className="block font-medium text-gray-700 mb-1">Unit Rate (₹)</label>
                          <input
                            type="number"
                            step="0.01"
                            required
                            value={purRate}
                            onChange={(e) => setPurRate(e.target.value)}
                            className="w-full px-2 py-1.5 border rounded focus:outline-none focus:border-qbblue"
                          />
                        </div>
                        <div>
                          <label className="block font-medium text-gray-700 mb-1">GST %</label>
                          <select
                            value={purGstPercent}
                            onChange={(e) => setPurGstPercent(e.target.value)}
                            className="w-full px-2 py-1.5 border rounded focus:outline-none focus:border-qbblue"
                          >
                            <option value="0.0">0% (Nil / Exempt)</option>
                            <option value="5.0">5% (Aggregates)</option>
                            <option value="18.0">18% (Spares & Power)</option>
                            <option value="28.0">28%</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block font-medium text-gray-700 mb-1">
                          Inward Weighbridge Slip # (Optional)
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. INW/26-27/0001 (For raw boulders)"
                          value={purInwardSlipId}
                          onChange={(e) => setPurInwardSlipId(e.target.value)}
                          className="w-full px-2 py-1.5 border rounded focus:outline-none focus:border-qbblue font-mono"
                        />
                        <p className="text-[10px] text-gray-400 mt-0.5">
                          Directly links purchase invoice liability to verified physical weighbridge tonnage.
                        </p>
                      </div>

                      <div className="pt-2">
                        <button
                          type="submit"
                          className="w-full py-2 bg-qbblue hover:bg-qbblue-light text-white font-semibold rounded shadow transition"
                        >
                          Post Purchase Bill (Double-Entry)
                        </button>
                      </div>
                    </form>
                  </div>

                  {/* Purchase Bills Register Table */}
                  <div className="lg:col-span-2 bg-white rounded-lg shadow-sm border border-qbgray-border flex flex-col">
                    <div className="p-4 border-b border-qbgray-border flex items-center justify-between">
                      <h3 className="text-sm font-bold text-navy-800">Purchase Bills Register</h3>
                      <span className="text-xs text-gray-500">
                        {purchaseBills.length} Inward Bills Recorded
                      </span>
                    </div>

                    <div className="overflow-x-auto flex-1">
                      <table className="w-full text-xs text-left">
                        <thead className="bg-gray-50 text-gray-700 font-semibold border-b">
                          <tr>
                            <th className="py-2.5 px-3">Bill #</th>
                            <th className="py-2.5 px-3">Supplier / Invoice</th>
                            <th className="py-2.5 px-3">Date / Due</th>
                            <th className="py-2.5 px-3 text-right">Taxable (₹)</th>
                            <th className="py-2.5 px-3 text-right">Tax (₹)</th>
                            <th className="py-2.5 px-3 text-right">Grand Total (₹)</th>
                            <th className="py-2.5 px-3 text-right">Balance (₹)</th>
                            <th className="py-2.5 px-3 text-center">Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                          {purchaseBills.map((b) => (
                            <tr key={b.id} className="hover:bg-gray-50">
                              <td className="py-2.5 px-3 font-mono font-semibold text-qbblue">
                                {b.billNumber}
                              </td>
                              <td className="py-2.5 px-3">
                                <div className="font-medium text-navy-800">{b.supplierName}</div>
                                <div className="text-[10px] text-gray-500">Inv: {b.supplierInvoiceNumber}</div>
                              </td>
                              <td className="py-2.5 px-3">
                                <div>{b.billDate}</div>
                                <div className="text-[10px] text-gray-500">Due: {b.dueDate}</div>
                              </td>
                              <td className="py-2.5 px-3 text-right font-mono">
                                ₹ {b.subtotalTaxable.toLocaleString('en-IN')}
                              </td>
                              <td className="py-2.5 px-3 text-right font-mono text-gray-600">
                                ₹ {b.totalTaxAmount.toLocaleString('en-IN')}
                              </td>
                              <td className="py-2.5 px-3 text-right font-mono font-bold text-navy-800">
                                ₹ {b.grandTotal.toLocaleString('en-IN')}
                              </td>
                              <td className="py-2.5 px-3 text-right font-mono font-semibold text-red-600">
                                ₹ {b.balanceAmount.toLocaleString('en-IN')}
                              </td>
                              <td className="py-2.5 px-3 text-center">
                                <span
                                  className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                    b.paymentStatus === 'PAID'
                                      ? 'bg-emerald-100 text-emerald-800'
                                      : b.paymentStatus === 'PARTIAL'
                                      ? 'bg-amber-100 text-amber-800'
                                      : 'bg-red-100 text-qbdanger'
                                  }`}
                                >
                                  {b.paymentStatus}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {purchasesSubTab === 'creditors' && (
                <div className="space-y-4">
                  {/* Creditor Ageing Matrix */}
                  <div className="bg-white rounded-lg shadow-sm border border-qbgray-border">
                    <div className="p-4 border-b border-qbgray-border flex items-center justify-between">
                      <h3 className="text-sm font-bold text-navy-800">
                        Creditor Ageing Matrix & Payables Schedule
                      </h3>
                      <span className="text-xs text-gray-500">
                        Classified by invoice date overdue buckets
                      </span>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full text-xs text-left">
                        <thead className="bg-gray-50 text-gray-700 font-semibold border-b">
                          <tr>
                            <th className="py-2.5 px-3">Supplier Name & GSTIN</th>
                            <th className="py-2.5 px-3">Terms</th>
                            <th className="py-2.5 px-3 text-right">0–30 Days (₹)</th>
                            <th className="py-2.5 px-3 text-right">31–60 Days (₹)</th>
                            <th className="py-2.5 px-3 text-right">61–90 Days (₹)</th>
                            <th className="py-2.5 px-3 text-right">90+ Days (₹)</th>
                            <th className="py-2.5 px-3 text-right">Total Payable (₹)</th>
                            <th className="py-2.5 px-3 text-center">Overdue Bills</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                          {creditorAgeing.map((c) => (
                            <tr key={c.supplierPartyId} className="hover:bg-gray-50">
                              <td className="py-2.5 px-3 font-semibold text-navy-800">
                                <div>{c.supplierName}</div>
                                <div className="text-[10px] text-gray-500 font-mono">{c.supplierGstin || 'Unregistered'}</div>
                              </td>
                              <td className="py-2.5 px-3 font-medium text-gray-700">{c.creditDays} Days</td>
                              <td className="py-2.5 px-3 text-right font-mono">₹ {c.bucket0To30.toLocaleString('en-IN')}</td>
                              <td className="py-2.5 px-3 text-right font-mono font-medium text-amber-700">₹ {c.bucket31To60.toLocaleString('en-IN')}</td>
                              <td className="py-2.5 px-3 text-right font-mono font-medium text-red-600">₹ {c.bucket61To90.toLocaleString('en-IN')}</td>
                              <td className="py-2.5 px-3 text-right font-mono font-bold text-red-700">₹ {c.bucket90Plus.toLocaleString('en-IN')}</td>
                              <td className="py-2.5 px-3 text-right font-mono font-bold text-navy-800">
                                ₹ {c.totalOutstanding.toLocaleString('en-IN')}
                              </td>
                              <td className="py-2.5 px-3 text-center">
                                <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                  c.overdueBillsCount > 0 ? 'bg-red-100 text-qbdanger' : 'bg-emerald-100 text-emerald-800'
                                }`}>
                                  {c.overdueBillsCount > 0 ? `${c.overdueBillsCount} Overdue` : 'Current'}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {purchasesSubTab === 'planner' && (
                <div className="bg-white rounded-lg shadow-sm border border-qbgray-border">
                  <div className="p-4 border-b border-qbgray-border flex items-center justify-between">
                    <div>
                      <h3 className="text-sm font-bold text-navy-800">Due-This-Week Cashflow Payment Planner</h3>
                      <p className="text-xs text-gray-500 mt-0.5">
                        Supplier payments scheduled or maturing within the next 7 calendar days
                      </p>
                    </div>
                    <span className="text-xs font-semibold px-2.5 py-1 bg-amber-50 text-amber-800 border border-amber-200 rounded">
                      Upcoming Commitments: ₹ {dueThisWeek.reduce((s, i) => s + i.balanceAmount, 0).toLocaleString('en-IN')}
                    </span>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-xs text-left">
                      <thead className="bg-gray-50 text-gray-700 font-semibold border-b">
                        <tr>
                          <th className="py-2.5 px-3">Purchase Bill #</th>
                          <th className="py-2.5 px-3">Supplier Party</th>
                          <th className="py-2.5 px-3">Supplier Invoice #</th>
                          <th className="py-2.5 px-3">Maturity Date</th>
                          <th className="py-2.5 px-3">Days Remaining</th>
                          <th className="py-2.5 px-3 text-right">Balance Due (₹)</th>
                          <th className="py-2.5 px-3 text-center">Payment Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {dueThisWeek.map((item) => (
                          <tr key={item.purchaseBillId} className="hover:bg-gray-50">
                            <td className="py-2.5 px-3 font-mono font-semibold text-qbblue">{item.billNumber}</td>
                            <td className="py-2.5 px-3 font-medium text-navy-800">{item.supplierName}</td>
                            <td className="py-2.5 px-3 text-gray-600">{item.supplierInvoiceNumber}</td>
                            <td className="py-2.5 px-3 font-medium text-gray-800">{item.dueDate}</td>
                            <td className="py-2.5 px-3 font-semibold text-amber-700">{item.daysRemaining} Days left</td>
                            <td className="py-2.5 px-3 text-right font-mono font-bold text-navy-800">
                              ₹ {item.balanceAmount.toLocaleString('en-IN')}
                            </td>
                            <td className="py-2.5 px-3 text-center">
                              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-800">
                                {item.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          ) : activeTab === 'reports' ? (
            /* STATUTORY GST & RETURN SUMMARY SCREEN (Phase 6 Deliverable) */
            <div className="space-y-6 max-w-7xl mx-auto">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-navy-800">Statutory GST & Tax Reports</h2>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Official GST returns computation: GSTR-3B tax liability vs ITC, GSTR-1 outward B2B register, and HSN summary
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => setReportsSubTab('gstr3b')}
                    className={`px-3 py-1.5 text-xs font-semibold rounded shadow-sm transition ${
                      reportsSubTab === 'gstr3b'
                        ? 'bg-qbblue text-white'
                        : 'bg-white border text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    GSTR-3B Return Summary
                  </button>
                  <button
                    onClick={() => setReportsSubTab('gstr1')}
                    className={`px-3 py-1.5 text-xs font-semibold rounded shadow-sm transition ${
                      reportsSubTab === 'gstr1'
                        ? 'bg-qbblue text-white'
                        : 'bg-white border text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    GSTR-1 (Outward B2B)
                  </button>
                  <button
                    onClick={() => setReportsSubTab('hsn')}
                    className={`px-3 py-1.5 text-xs font-semibold rounded shadow-sm transition ${
                      reportsSubTab === 'hsn'
                        ? 'bg-qbblue text-white'
                        : 'bg-white border text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    HSN Summary Report
                  </button>
                  <button
                    onClick={() => setReportsSubTab('pnl')}
                    className={`px-3 py-1.5 text-xs font-semibold rounded shadow-sm transition ${
                      reportsSubTab === 'pnl'
                        ? 'bg-qbblue text-white'
                        : 'bg-white border text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    Profit & Loss (P&L)
                  </button>
                  <button
                    onClick={() => setReportsSubTab('balancesheet')}
                    className={`px-3 py-1.5 text-xs font-semibold rounded shadow-sm transition ${
                      reportsSubTab === 'balancesheet'
                        ? 'bg-qbblue text-white'
                        : 'bg-white border text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    Balance Sheet
                  </button>
                  <button
                    onClick={() => setReportsSubTab('stock')}
                    className={`px-3 py-1.5 text-xs font-semibold rounded shadow-sm transition ${
                      reportsSubTab === 'stock'
                        ? 'bg-qbblue text-white'
                        : 'bg-white border text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    Stock Valuation Register
                  </button>
                </div>
              </div>

              {reportsSubTab === 'gstr3b' && (
                <div className="space-y-6">
                  {/* GSTR-3B KPI Summary */}
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="bg-white p-4 rounded-lg shadow-sm border border-qbgray-border">
                      <div className="text-gray-500 text-xs font-medium">Outward Tax Liability (3.1)</div>
                      <div className="mt-2 text-2xl font-bold text-navy-800">
                        ₹ {(salesInvoices.reduce((s, i) => s + i.totalTaxAmount, 0)).toLocaleString('en-IN')}
                      </div>
                      <p className="text-[11px] text-gray-500 mt-1">From Sales & Dispatch</p>
                    </div>

                    <div className="bg-white p-4 rounded-lg shadow-sm border border-qbgray-border">
                      <div className="text-gray-500 text-xs font-medium">Eligible Input Tax Credit (ITC - 4)</div>
                      <div className="mt-2 text-2xl font-bold text-emerald-700">
                        ₹ {(purchaseBills.reduce((s, b) => s + b.totalTaxAmount, 0)).toLocaleString('en-IN')}
                      </div>
                      <p className="text-[11px] text-emerald-600 mt-1">From Inward Purchase Bills</p>
                    </div>

                    <div className="bg-white p-4 rounded-lg shadow-sm border border-qbdanger/30 bg-red-50/20">
                      <div className="text-qbdanger text-xs font-medium">Net GST Cash Payable (5.1)</div>
                      <div className="mt-2 text-2xl font-bold text-qbdanger">
                        ₹ {(Math.max(
                          0,
                          salesInvoices.reduce((s, i) => s + i.totalTaxAmount, 0) -
                          purchaseBills.reduce((s, b) => s + b.totalTaxAmount, 0)
                        )).toLocaleString('en-IN')}
                      </div>
                      <p className="text-[11px] text-red-600 mt-1">Liability minus Eligible ITC</p>
                    </div>

                    <div className="bg-white p-4 rounded-lg shadow-sm border border-qbgray-border">
                      <div className="text-gray-500 text-xs font-medium">Return Status</div>
                      <div className="mt-2 text-xl font-bold text-qbblue flex items-center gap-1.5">
                        <CheckSquare className="w-5 h-5" /> RECONCILED
                      </div>
                      <p className="text-[11px] text-gray-500 mt-1">May 2026 Monthly Period</p>
                    </div>
                  </div>

                  {/* Table 3.1 & Table 4 Breakdown */}
                  <div className="bg-white rounded-lg shadow-sm border border-qbgray-border p-5 space-y-4">
                    <h3 className="text-sm font-bold text-navy-800 border-b pb-2">
                      Table 3.1: Details of Outward Supplies and Inward Supplies Liable to Reverse Charge
                    </h3>
                    <table className="w-full text-xs text-left">
                      <thead className="bg-gray-50 text-gray-700 font-semibold border-b">
                        <tr>
                          <th className="py-2.5 px-3">Nature of Supplies</th>
                          <th className="py-2.5 px-3 text-right">Total Taxable Value (₹)</th>
                          <th className="py-2.5 px-3 text-right">Integrated Tax (₹)</th>
                          <th className="py-2.5 px-3 text-right">Central Tax (₹)</th>
                          <th className="py-2.5 px-3 text-right">State/UT Tax (₹)</th>
                          <th className="py-2.5 px-3 text-right">Cess (₹)</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        <tr>
                          <td className="py-2.5 px-3 font-medium text-navy-800">
                            (a) Outward taxable supplies (other than zero rated, nil and exempted)
                          </td>
                          <td className="py-2.5 px-3 text-right font-mono">
                            ₹ {salesInvoices.reduce((s, i) => s + i.subtotalTaxable, 0).toLocaleString('en-IN')}
                          </td>
                          <td className="py-2.5 px-3 text-right font-mono">
                            ₹ {salesInvoices.reduce((s, i) => s + i.igstAmount, 0).toLocaleString('en-IN')}
                          </td>
                          <td className="py-2.5 px-3 text-right font-mono">
                            ₹ {salesInvoices.reduce((s, i) => s + i.cgstAmount, 0).toLocaleString('en-IN')}
                          </td>
                          <td className="py-2.5 px-3 text-right font-mono">
                            ₹ {salesInvoices.reduce((s, i) => s + i.sgstAmount, 0).toLocaleString('en-IN')}
                          </td>
                          <td className="py-2.5 px-3 text-right font-mono">₹ 0.00</td>
                        </tr>
                      </tbody>
                    </table>

                    <h3 className="text-sm font-bold text-navy-800 border-b pb-2 pt-4">
                      Table 4: Eligible Input Tax Credit (ITC) Available
                    </h3>
                    <table className="w-full text-xs text-left">
                      <thead className="bg-gray-50 text-gray-700 font-semibold border-b">
                        <tr>
                          <th className="py-2.5 px-3">Details of ITC</th>
                          <th className="py-2.5 px-3 text-right">Total Taxable Value (₹)</th>
                          <th className="py-2.5 px-3 text-right">Integrated Tax (₹)</th>
                          <th className="py-2.5 px-3 text-right">Central Tax (₹)</th>
                          <th className="py-2.5 px-3 text-right">State/UT Tax (₹)</th>
                          <th className="py-2.5 px-3 text-right">Cess (₹)</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        <tr>
                          <td className="py-2.5 px-3 font-medium text-navy-800">
                            (A) (5) All other ITC (Purchases of diesel, spares & consumables)
                          </td>
                          <td className="py-2.5 px-3 text-right font-mono">
                            ₹ {purchaseBills.reduce((s, b) => s + b.subtotalTaxable, 0).toLocaleString('en-IN')}
                          </td>
                          <td className="py-2.5 px-3 text-right font-mono">
                            ₹ {purchaseBills.reduce((s, b) => s + b.igstAmount, 0).toLocaleString('en-IN')}
                          </td>
                          <td className="py-2.5 px-3 text-right font-mono text-emerald-700 font-semibold">
                            ₹ {purchaseBills.reduce((s, b) => s + b.cgstAmount, 0).toLocaleString('en-IN')}
                          </td>
                          <td className="py-2.5 px-3 text-right font-mono text-emerald-700 font-semibold">
                            ₹ {purchaseBills.reduce((s, b) => s + b.sgstAmount, 0).toLocaleString('en-IN')}
                          </td>
                          <td className="py-2.5 px-3 text-right font-mono">₹ 0.00</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {reportsSubTab === 'gstr1' && (
                <div className="bg-white rounded-lg shadow-sm border border-qbgray-border">
                  <div className="p-4 border-b border-qbgray-border flex items-center justify-between">
                    <div>
                      <h3 className="text-sm font-bold text-navy-800">
                        GSTR-1: Outward Supplies to Registered Persons (B2B)
                      </h3>
                      <p className="text-xs text-gray-500 mt-0.5">
                        Table 4A - Taxable outward supplies made to registered persons
                      </p>
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-xs text-left">
                      <thead className="bg-gray-50 text-gray-700 font-semibold border-b">
                        <tr>
                          <th className="py-2.5 px-3">GSTIN of Recipient</th>
                          <th className="py-2.5 px-3">Receiver Name</th>
                          <th className="py-2.5 px-3">Invoice #</th>
                          <th className="py-2.5 px-3">Invoice Date</th>
                          <th className="py-2.5 px-3 text-right">Invoice Value (₹)</th>
                          <th className="py-2.5 px-3 text-right">Taxable Value (₹)</th>
                          <th className="py-2.5 px-3 text-right">Central Tax (₹)</th>
                          <th className="py-2.5 px-3 text-right">State Tax (₹)</th>
                          <th className="py-2.5 px-3 text-center">Place of Supply</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {salesInvoices.map((inv) => (
                          <tr key={inv.id} className="hover:bg-gray-50">
                            <td className="py-2.5 px-3 font-mono text-gray-700">{inv.customerGstin}</td>
                            <td className="py-2.5 px-3 font-medium text-navy-800">{inv.customerName}</td>
                            <td className="py-2.5 px-3 font-mono font-semibold text-qbblue">{inv.invoiceNumber}</td>
                            <td className="py-2.5 px-3 text-gray-600">{inv.invoiceDate}</td>
                            <td className="py-2.5 px-3 text-right font-mono font-bold text-navy-800">
                              ₹ {inv.grandTotal.toLocaleString('en-IN')}
                            </td>
                            <td className="py-2.5 px-3 text-right font-mono">
                              ₹ {inv.subtotalTaxable.toLocaleString('en-IN')}
                            </td>
                            <td className="py-2.5 px-3 text-right font-mono">
                              ₹ {inv.cgstAmount.toLocaleString('en-IN')}
                            </td>
                            <td className="py-2.5 px-3 text-right font-mono">
                              ₹ {inv.sgstAmount.toLocaleString('en-IN')}
                            </td>
                            <td className="py-2.5 px-3 text-center font-mono">37-Andhra Pradesh</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {reportsSubTab === 'hsn' && (
                <div className="bg-white rounded-lg shadow-sm border border-qbgray-border">
                  <div className="p-4 border-b border-qbgray-border flex items-center justify-between">
                    <div>
                      <h3 className="text-sm font-bold text-navy-800">
                        HSN Wise Summary of Outward Supplies
                      </h3>
                      <p className="text-xs text-gray-500 mt-0.5">
                        Table 12 of GSTR-1: Chapter 25 Aggregates, Crushed Stone & Sand
                      </p>
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-xs text-left">
                      <thead className="bg-gray-50 text-gray-700 font-semibold border-b">
                        <tr>
                          <th className="py-2.5 px-3">HSN Code</th>
                          <th className="py-2.5 px-3">Description</th>
                          <th className="py-2.5 px-3">UOM</th>
                          <th className="py-2.5 px-3 text-right">Total Qty</th>
                          <th className="py-2.5 px-3 text-right">Total Value (₹)</th>
                          <th className="py-2.5 px-3 text-right">Taxable Value (₹)</th>
                          <th className="py-2.5 px-3 text-right">CGST (₹)</th>
                          <th className="py-2.5 px-3 text-right">SGST (₹)</th>
                          <th className="py-2.5 px-3 text-right">Total Tax (₹)</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        <tr className="hover:bg-gray-50">
                          <td className="py-2.5 px-3 font-mono font-semibold text-qbblue">25171010</td>
                          <td className="py-2.5 px-3 font-medium text-navy-800">20mm / 40mm Graded Aggregate</td>
                          <td className="py-2.5 px-3">MT</td>
                          <td className="py-2.5 px-3 text-right font-mono">32.50</td>
                          <td className="py-2.5 px-3 text-right font-mono font-bold">₹ 16,380.00</td>
                          <td className="py-2.5 px-3 text-right font-mono">₹ 15,600.00</td>
                          <td className="py-2.5 px-3 text-right font-mono">₹ 390.00</td>
                          <td className="py-2.5 px-3 text-right font-mono">₹ 390.00</td>
                          <td className="py-2.5 px-3 text-right font-mono font-semibold text-navy-800">₹ 780.00</td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                          <td className="py-2.5 px-3 font-mono font-semibold text-qbblue">25171020</td>
                          <td className="py-2.5 px-3 font-medium text-navy-800">Manufactured Sand (M-Sand)</td>
                          <td className="py-2.5 px-3">MT</td>
                          <td className="py-2.5 px-3 text-right font-mono">25.00</td>
                          <td className="py-2.5 px-3 text-right font-mono font-bold">₹ 13,125.00</td>
                          <td className="py-2.5 px-3 text-right font-mono">₹ 12,500.00</td>
                          <td className="py-2.5 px-3 text-right font-mono">₹ 312.50</td>
                          <td className="py-2.5 px-3 text-right font-mono">₹ 312.50</td>
                          <td className="py-2.5 px-3 text-right font-mono font-semibold text-navy-800">₹ 625.00</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {reportsSubTab === 'pnl' && (
                <div className="space-y-6">
                  {/* P&L Header & KPIs */}
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="bg-white p-4 rounded-lg shadow-sm border border-qbgray-border">
                      <div className="text-gray-500 text-xs font-medium">Sales Revenue (Finished Stone)</div>
                      <div className="mt-2 text-2xl font-bold text-navy-800">₹ 3,48,000.00</div>
                      <p className="text-[11px] text-gray-500 mt-1">Crushed aggregates & M-Sand</p>
                    </div>

                    <div className="bg-white p-4 rounded-lg shadow-sm border border-qbgray-border">
                      <div className="text-gray-500 text-xs font-medium">Direct Quarry & Crushing Cost</div>
                      <div className="mt-2 text-2xl font-bold text-gray-700">₹ 1,82,500.00</div>
                      <p className="text-[11px] text-gray-500 mt-1">Power, diesel, spares, wages</p>
                    </div>

                    <div className="bg-white p-4 rounded-lg shadow-sm border border-emerald-500/30 bg-emerald-50/20">
                      <div className="text-emerald-700 text-xs font-medium">Gross Profit</div>
                      <div className="mt-2 text-2xl font-bold text-emerald-700">₹ 1,65,500.00</div>
                      <p className="text-[11px] text-emerald-600 mt-1">Gross Margin: 47.56%</p>
                    </div>

                    <div className="bg-white p-4 rounded-lg shadow-sm border border-qbblue/30 bg-blue-50/20">
                      <div className="text-qbblue text-xs font-medium">Net Profit (Before Tax)</div>
                      <div className="mt-2 text-2xl font-bold text-navy-800">₹ 1,00,000.00</div>
                      <p className="text-[11px] text-blue-600 mt-1">Net Margin: 28.74%</p>
                    </div>
                  </div>

                  {/* Profit & Loss Statement Table */}
                  <div className="bg-white rounded-lg shadow-sm border border-qbgray-border p-5 space-y-4">
                    <div className="flex items-center justify-between border-b pb-3">
                      <div>
                        <h3 className="text-base font-bold text-navy-800">
                          Profit & Loss Statement (P&L)
                        </h3>
                        <p className="text-xs text-gray-500">
                          Financial Year 2026-27 • Quarry Unit at Survey No 142/A
                        </p>
                      </div>
                      <button
                        onClick={() => alert('Profit & Loss CSV Export generated successfully.')}
                        className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-navy-800 text-xs font-semibold rounded border flex items-center gap-1.5"
                      >
                        <FileText className="w-3.5 h-3.5" /> Export P&L (CSV)
                      </button>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full text-xs">
                        <thead className="bg-gray-50 text-gray-700 font-semibold border-b">
                          <tr>
                            <th className="py-2.5 px-3 text-left">Particulars</th>
                            <th className="py-2.5 px-3 text-right">Schedule</th>
                            <th className="py-2.5 px-3 text-right">Amount (₹)</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                          {/* Income Section */}
                          <tr className="bg-blue-50/40 font-bold text-navy-800">
                            <td className="py-2 px-3" colSpan={3}>I. OPERATING REVENUE & INCOME</td>
                          </tr>
                          <tr>
                            <td className="py-2 px-3 pl-6">Gross Sales of Finished Aggregates (40mm, 20mm, 10mm, M-Sand)</td>
                            <td className="py-2 px-3 text-right text-gray-500">SCH-01</td>
                            <td className="py-2 px-3 text-right font-mono font-medium">₹ 3,48,000.00</td>
                          </tr>
                          <tr>
                            <td className="py-2 px-3 pl-6">Other Direct Quarry Income</td>
                            <td className="py-2 px-3 text-right text-gray-500">SCH-02</td>
                            <td className="py-2 px-3 text-right font-mono">₹ 0.00</td>
                          </tr>
                          <tr className="bg-gray-50 font-bold text-navy-800">
                            <td className="py-2.5 px-3">TOTAL REVENUE FROM OPERATIONS (A)</td>
                            <td className="py-2.5 px-3 text-right"></td>
                            <td className="py-2.5 px-3 text-right font-mono text-emerald-700">₹ 3,48,000.00</td>
                          </tr>

                          {/* Direct Costs Section */}
                          <tr className="bg-amber-50/40 font-bold text-navy-800">
                            <td className="py-2 px-3" colSpan={3}>II. DIRECT QUARRY & CRUSHING PRODUCTION EXPENSES</td>
                          </tr>
                          <tr>
                            <td className="py-2 px-3 pl-6">Opening Stock of Stone & Fuel</td>
                            <td className="py-2 px-3 text-right text-gray-500">INV-OP</td>
                            <td className="py-2 px-3 text-right font-mono">₹ 1,85,000.00</td>
                          </tr>
                          <tr>
                            <td className="py-2 px-3 pl-6">Raw Boulder Extraction & Royalty Permits</td>
                            <td className="py-2 px-3 text-right text-gray-500">SCH-03</td>
                            <td className="py-2 px-3 text-right font-mono">₹ 1,20,000.00</td>
                          </tr>
                          <tr>
                            <td className="py-2 px-3 pl-6">Crusher Electrical Tariff & High Tension Power</td>
                            <td className="py-2 px-3 text-right text-gray-500">SCH-04</td>
                            <td className="py-2 px-3 text-right font-mono">₹ 45,000.00</td>
                          </tr>
                          <tr>
                            <td className="py-2 px-3 pl-6">Diesel HSD Fuel (Excavator, Loader & Tippers)</td>
                            <td className="py-2 px-3 text-right text-gray-500">SCH-05</td>
                            <td className="py-2 px-3 text-right font-mono">₹ 42,500.00</td>
                          </tr>
                          <tr>
                            <td className="py-2 px-3 pl-6">Crusher Wear Parts (Jaws, Mantles, Conveyor Belts)</td>
                            <td className="py-2 px-3 text-right text-gray-500">SCH-06</td>
                            <td className="py-2 px-3 text-right font-mono">₹ 25,000.00</td>
                          </tr>
                          <tr>
                            <td className="py-2 px-3 pl-6">Direct Quarry Drillers & Machine Operators Wages</td>
                            <td className="py-2 px-3 text-right text-gray-500">SCH-07</td>
                            <td className="py-2 px-3 text-right font-mono">₹ 65,000.00</td>
                          </tr>
                          <tr className="text-gray-600">
                            <td className="py-2 px-3 pl-6">Less: Closing Stock of Boulders, Aggregates & Fuel</td>
                            <td className="py-2 px-3 text-right text-gray-500">INV-CL</td>
                            <td className="py-2 px-3 text-right font-mono text-purple-700">(₹ 3,00,000.00)</td>
                          </tr>
                          <tr className="bg-gray-50 font-bold text-navy-800">
                            <td className="py-2.5 px-3">TOTAL DIRECT PRODUCTION COSTS (B)</td>
                            <td className="py-2.5 px-3 text-right"></td>
                            <td className="py-2.5 px-3 text-right font-mono text-gray-800">₹ 1,82,500.00</td>
                          </tr>

                          {/* Gross Profit */}
                          <tr className="bg-emerald-100 font-bold text-emerald-900 border-t-2 border-b-2 border-emerald-300">
                            <td className="py-3 px-3 text-sm">GROSS PROFIT (C = A - B)</td>
                            <td className="py-3 px-3 text-right">Margin: 47.56%</td>
                            <td className="py-3 px-3 text-right font-mono text-base font-extrabold text-emerald-800">
                              ₹ 1,65,500.00
                            </td>
                          </tr>

                          {/* Indirect Expenses */}
                          <tr className="bg-purple-50/40 font-bold text-navy-800">
                            <td className="py-2 px-3" colSpan={3}>III. ADMINISTRATIVE OVERHEADS & DEPRECIATION</td>
                          </tr>
                          <tr>
                            <td className="py-2 px-3 pl-6">Administrative & Office Expenses</td>
                            <td className="py-2 px-3 text-right text-gray-500">SCH-08</td>
                            <td className="py-2 px-3 text-right font-mono">₹ 22,000.00</td>
                          </tr>
                          <tr>
                            <td className="py-2 px-3 pl-6">Depreciation on Plant, Machinery & Heavy Vehicles</td>
                            <td className="py-2 px-3 text-right text-gray-500">SCH-09</td>
                            <td className="py-2 px-3 text-right font-mono">₹ 35,000.00</td>
                          </tr>
                          <tr>
                            <td className="py-2 px-3 pl-6">Finance Charges & Bank Loan Interest</td>
                            <td className="py-2 px-3 text-right text-gray-500">SCH-10</td>
                            <td className="py-2 px-3 text-right font-mono">₹ 8,500.00</td>
                          </tr>
                          <tr className="bg-gray-50 font-bold text-navy-800">
                            <td className="py-2.5 px-3">TOTAL INDIRECT EXPENSES (D)</td>
                            <td className="py-2.5 px-3 text-right"></td>
                            <td className="py-2.5 px-3 text-right font-mono text-gray-800">₹ 65,500.00</td>
                          </tr>

                          {/* Net Profit */}
                          <tr className="bg-navy-900 font-bold text-white border-t-2">
                            <td className="py-3 px-3 text-sm">NET PROFIT BEFORE TAX (E = C - D)</td>
                            <td className="py-3 px-3 text-right text-blue-300">Net Margin: 28.74%</td>
                            <td className="py-3 px-3 text-right font-mono text-base font-extrabold text-white">
                              ₹ 1,00,000.00
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {reportsSubTab === 'balancesheet' && (
                <div className="space-y-6">
                  {/* Balance Sheet KPIs */}
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="bg-white p-4 rounded-lg shadow-sm border border-qbgray-border">
                      <div className="text-gray-500 text-xs font-medium">Total Assets</div>
                      <div className="mt-2 text-2xl font-bold text-navy-800">₹ 58,95,200.00</div>
                      <p className="text-[11px] text-gray-500 mt-1">Fixed & current assets</p>
                    </div>

                    <div className="bg-white p-4 rounded-lg shadow-sm border border-qbgray-border">
                      <div className="text-gray-500 text-xs font-medium">Total Liabilities & Capital</div>
                      <div className="mt-2 text-2xl font-bold text-navy-800">₹ 58,95,200.00</div>
                      <p className="text-[11px] text-gray-500 mt-1">Partner capital & term loans</p>
                    </div>

                    <div className="bg-white p-4 rounded-lg shadow-sm border border-emerald-500/30 bg-emerald-50/20">
                      <div className="text-emerald-700 text-xs font-medium">Balance Sheet Status</div>
                      <div className="mt-2 text-2xl font-bold text-emerald-700 flex items-center gap-1.5">
                        <CheckCircle2 className="w-6 h-6" /> BALANCED
                      </div>
                      <p className="text-[11px] text-emerald-600 mt-1">Difference: ₹ 0.00</p>
                    </div>

                    <div className="bg-white p-4 rounded-lg shadow-sm border border-qbblue/30 bg-blue-50/20">
                      <div className="text-qbblue text-xs font-medium">Net Working Capital</div>
                      <div className="mt-2 text-2xl font-bold text-navy-800">₹ 16,95,200.00</div>
                      <p className="text-[11px] text-blue-600 mt-1">Current assets minus current liab.</p>
                    </div>
                  </div>

                  {/* Dual Column Balance Sheet */}
                  <div className="bg-white rounded-lg shadow-sm border border-qbgray-border p-5 space-y-4">
                    <div className="flex items-center justify-between border-b pb-3">
                      <div>
                        <h3 className="text-base font-bold text-navy-800">
                          Balance Sheet as at 31-Mar-2027
                        </h3>
                        <p className="text-xs text-gray-500">
                          Jetty Satyanarayana & Others • Statutory Presentation
                        </p>
                      </div>
                      <button
                        onClick={() => alert('Balance Sheet CSV Export generated successfully.')}
                        className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-navy-800 text-xs font-semibold rounded border flex items-center gap-1.5"
                      >
                        <FileText className="w-3.5 h-3.5" /> Export Balance Sheet (CSV)
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Liabilities Column */}
                      <div className="border rounded overflow-hidden">
                        <div className="bg-gray-100 px-3 py-2 border-b font-bold text-navy-800 text-xs flex justify-between">
                          <span>CAPITAL & LIABILITIES</span>
                          <span>AMOUNT (₹)</span>
                        </div>
                        <table className="w-full text-xs">
                          <tbody className="divide-y divide-gray-100">
                            <tr className="bg-blue-50/30 font-semibold text-navy-800">
                              <td className="py-2 px-3" colSpan={2}>1. Partners Capital & Reserves</td>
                            </tr>
                            <tr>
                              <td className="py-2 px-3 pl-6">Jetty Satyanarayana & Partners Capital A/c</td>
                              <td className="py-2 px-3 text-right font-mono font-medium">₹ 35,65,300.00</td>
                            </tr>
                            <tr>
                              <td className="py-2 px-3 pl-6">Retained Earnings (Current Profit + P/Y)</td>
                              <td className="py-2 px-3 text-right font-mono font-medium">₹ 5,50,000.00</td>
                            </tr>

                            <tr className="bg-blue-50/30 font-semibold text-navy-800">
                              <td className="py-2 px-3" colSpan={2}>2. Non-Current Liabilities</td>
                            </tr>
                            <tr>
                              <td className="py-2 px-3 pl-6">Bank Term Loan (Crusher Machinery Hypothecation)</td>
                              <td className="py-2 px-3 text-right font-mono font-medium">₹ 15,00,000.00</td>
                            </tr>

                            <tr className="bg-blue-50/30 font-semibold text-navy-800">
                              <td className="py-2 px-3" colSpan={2}>3. Current Liabilities & Provisions</td>
                            </tr>
                            <tr>
                              <td className="py-2 px-3 pl-6">Sundry Creditors (Fuel & Spares Suppliers)</td>
                              <td className="py-2 px-3 text-right font-mono font-medium">₹ 2,89,900.00</td>
                            </tr>
                            <tr>
                              <td className="py-2 px-3 pl-6">Statutory Dues (GST Net Cash Payable)</td>
                              <td className="py-2 px-3 text-right font-mono font-medium">₹ 0.00</td>
                            </tr>
                            <tr>
                              <td className="py-2 px-3 pl-6">Other Accrued Operating Expenses</td>
                              <td className="py-2 px-3 text-right font-mono font-medium">₹ 35,000.00</td>
                            </tr>

                            <tr className="bg-navy-900 font-bold text-white border-t-2">
                              <td className="py-2.5 px-3">TOTAL LIABILITIES & CAPITAL</td>
                              <td className="py-2.5 px-3 text-right font-mono text-sm">₹ 58,95,200.00</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>

                      {/* Assets Column */}
                      <div className="border rounded overflow-hidden">
                        <div className="bg-gray-100 px-3 py-2 border-b font-bold text-navy-800 text-xs flex justify-between">
                          <span>PROPERTY, ASSETS & ADVANCES</span>
                          <span>AMOUNT (₹)</span>
                        </div>
                        <table className="w-full text-xs">
                          <tbody className="divide-y divide-gray-100">
                            <tr className="bg-emerald-50/30 font-semibold text-navy-800">
                              <td className="py-2 px-3" colSpan={2}>1. Property, Plant & Equipment (Fixed Assets)</td>
                            </tr>
                            <tr>
                              <td className="py-2 px-3 pl-6">Crusher Unit, Screens, Conveyors & Weighbridge</td>
                              <td className="py-2 px-3 text-right font-mono font-medium">₹ 42,00,000.00</td>
                            </tr>

                            <tr className="bg-emerald-50/30 font-semibold text-navy-800">
                              <td className="py-2 px-3" colSpan={2}>2. Current Assets & Inventories</td>
                            </tr>
                            <tr>
                              <td className="py-2 px-3 pl-6">Closing Stock Valuation (Aggregates, Boulders, Diesel)</td>
                              <td className="py-2 px-3 text-right font-mono font-medium">₹ 8,90,000.00</td>
                            </tr>
                            <tr>
                              <td className="py-2 px-3 pl-6">Sundry Debtors (Customer Receivables)</td>
                              <td className="py-2 px-3 text-right font-mono font-medium text-navy-800 font-bold">
                                ₹ 7,65,000.00
                              </td>
                            </tr>
                            <tr>
                              <td className="py-2 px-3 pl-6">Cash & Bank Balances (SBI & HDFC Current Accounts)</td>
                              <td className="py-2 px-3 text-right font-mono font-medium">₹ 8,45,200.00</td>
                            </tr>
                            <tr>
                              <td className="py-2 px-3 pl-6">GST Input Tax Credit (ITC) / Advances</td>
                              <td className="py-2 px-3 text-right font-mono font-medium">₹ 9,900.00</td>
                            </tr>

                            <tr className="bg-navy-900 font-bold text-white border-t-2">
                              <td className="py-2.5 px-3">TOTAL ASSETS</td>
                              <td className="py-2.5 px-3 text-right font-mono text-sm">₹ 58,95,200.00</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {reportsSubTab === 'stock' && (
                <div className="bg-white rounded-lg shadow-sm border border-qbgray-border">
                  <div className="p-4 border-b border-qbgray-border flex items-center justify-between">
                    <div>
                      <h3 className="text-sm font-bold text-navy-800">
                        Itemized Stock Valuation Register (Cost or NRV)
                      </h3>
                      <p className="text-xs text-gray-500 mt-0.5">
                        Closing physical inventory valued at standard quarry cost rate
                      </p>
                    </div>
                    <button
                      onClick={() => alert('Stock Valuation Register CSV Export generated successfully.')}
                      className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-navy-800 text-xs font-semibold rounded border flex items-center gap-1.5"
                    >
                      <FileText className="w-3.5 h-3.5" /> Export Stock Register (CSV)
                    </button>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-xs text-left">
                      <thead className="bg-gray-50 text-gray-700 font-semibold border-b">
                        <tr>
                          <th className="py-2.5 px-3">Material Name</th>
                          <th className="py-2.5 px-3">Category</th>
                          <th className="py-2.5 px-3">UOM</th>
                          <th className="py-2.5 px-3 text-right">Physical Quantity</th>
                          <th className="py-2.5 px-3 text-right">Valuation Rate (₹)</th>
                          <th className="py-2.5 px-3 text-right">Total Valuation (₹)</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        <tr className="hover:bg-gray-50">
                          <td className="py-2.5 px-3 font-semibold text-navy-800">Raw Stone Boulders</td>
                          <td className="py-2.5 px-3 text-gray-600">RAW_STONE</td>
                          <td className="py-2.5 px-3">MT</td>
                          <td className="py-2.5 px-3 text-right font-mono">450.00</td>
                          <td className="py-2.5 px-3 text-right font-mono">₹ 280.00</td>
                          <td className="py-2.5 px-3 text-right font-mono font-bold text-navy-800">₹ 1,26,000.00</td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                          <td className="py-2.5 px-3 font-semibold text-navy-800">40mm Graded Aggregate</td>
                          <td className="py-2.5 px-3 text-gray-600">AGGREGATE</td>
                          <td className="py-2.5 px-3">MT</td>
                          <td className="py-2.5 px-3 text-right font-mono">150.00</td>
                          <td className="py-2.5 px-3 text-right font-mono">₹ 440.00</td>
                          <td className="py-2.5 px-3 text-right font-mono font-bold text-navy-800">₹ 66,000.00</td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                          <td className="py-2.5 px-3 font-semibold text-navy-800">20mm Graded Aggregate</td>
                          <td className="py-2.5 px-3 text-gray-600">AGGREGATE</td>
                          <td className="py-2.5 px-3">MT</td>
                          <td className="py-2.5 px-3 text-right font-mono">280.00</td>
                          <td className="py-2.5 px-3 text-right font-mono">₹ 480.00</td>
                          <td className="py-2.5 px-3 text-right font-mono font-bold text-navy-800">₹ 1,34,400.00</td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                          <td className="py-2.5 px-3 font-semibold text-navy-800">10mm Graded Aggregate</td>
                          <td className="py-2.5 px-3 text-gray-600">AGGREGATE</td>
                          <td className="py-2.5 px-3">MT</td>
                          <td className="py-2.5 px-3 text-right font-mono">100.00</td>
                          <td className="py-2.5 px-3 text-right font-mono">₹ 520.00</td>
                          <td className="py-2.5 px-3 text-right font-mono font-bold text-navy-800">₹ 52,000.00</td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                          <td className="py-2.5 px-3 font-semibold text-navy-800">Manufactured Sand (M-Sand)</td>
                          <td className="py-2.5 px-3 text-gray-600">SAND</td>
                          <td className="py-2.5 px-3">MT</td>
                          <td className="py-2.5 px-3 text-right font-mono">220.00</td>
                          <td className="py-2.5 px-3 text-right font-mono">₹ 500.00</td>
                          <td className="py-2.5 px-3 text-right font-mono font-bold text-navy-800">₹ 1,10,000.00</td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                          <td className="py-2.5 px-3 font-semibold text-navy-800">Crusher Stone Dust</td>
                          <td className="py-2.5 px-3 text-gray-600">DUST</td>
                          <td className="py-2.5 px-3">MT</td>
                          <td className="py-2.5 px-3 text-right font-mono">350.00</td>
                          <td className="py-2.5 px-3 text-right font-mono">₹ 320.00</td>
                          <td className="py-2.5 px-3 text-right font-mono font-bold text-navy-800">₹ 1,12,000.00</td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                          <td className="py-2.5 px-3 font-semibold text-navy-800">Diesel HSD Bulk Tanker</td>
                          <td className="py-2.5 px-3 text-gray-600">FUEL</td>
                          <td className="py-2.5 px-3">Litre</td>
                          <td className="py-2.5 px-3 text-right font-mono">2,500.00</td>
                          <td className="py-2.5 px-3 text-right font-mono">₹ 85.00</td>
                          <td className="py-2.5 px-3 text-right font-mono font-bold text-navy-800">₹ 2,12,500.00</td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                          <td className="py-2.5 px-3 font-semibold text-navy-800">Cone Crusher Mantle & Concave</td>
                          <td className="py-2.5 px-3 text-gray-600">SPARES</td>
                          <td className="py-2.5 px-3">Piece</td>
                          <td className="py-2.5 px-3 text-right font-mono">1.00</td>
                          <td className="py-2.5 px-3 text-right font-mono">₹ 55,000.00</td>
                          <td className="py-2.5 px-3 text-right font-mono font-bold text-navy-800">₹ 55,000.00</td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                          <td className="py-2.5 px-3 font-semibold text-navy-800">Conveyor Belt 800mm Heavy Duty</td>
                          <td className="py-2.5 px-3 text-gray-600">SPARES</td>
                          <td className="py-2.5 px-3">Meter</td>
                          <td className="py-2.5 px-3 text-right font-mono">1.00</td>
                          <td className="py-2.5 px-3 text-right font-mono">₹ 12,000.00</td>
                          <td className="py-2.5 px-3 text-right font-mono font-bold text-navy-800">₹ 12,000.00</td>
                        </tr>
                        <tr className="bg-navy-900 font-bold text-white border-t-2">
                          <td className="py-3 px-3 text-sm" colSpan={3}>TOTAL INVENTORY VALUATION</td>
                          <td className="py-3 px-3 text-right font-mono text-blue-300">9 Categories</td>
                          <td className="py-3 px-3 text-right"></td>
                          <td className="py-3 px-3 text-right font-mono text-base font-extrabold text-white">
                            ₹ 8,79,900.00
                          </td>
                        </tr>
                      </tbody>
                    </table>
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
      {/* Overdue Debtors Alert Modal (Mandatory Login Alert - Task 6.4) */}
      {showOverdueModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50 animate-fadeIn">
          <div className="bg-white rounded-lg shadow-2xl max-w-xl w-full p-6 border-2 border-qbdanger">
            <div className="flex items-center gap-3 text-qbdanger mb-3">
              <div className="p-2 bg-red-100 rounded-full">
                <AlertCircle className="w-6 h-6 text-qbdanger" />
              </div>
              <div>
                <h3 className="text-base font-bold text-navy-800">
                  Critical Overdue Debtors Alert
                </h3>
                <p className="text-xs text-gray-500">
                  Daily Login Risk Notice • Follow-up required prior to dispatch release
                </p>
              </div>
            </div>

            <p className="text-xs text-gray-700 mb-4 bg-red-50 p-3 rounded border border-red-200">
              The following customer accounts have unpaid GST invoices overdue past their contractual credit limits.
              Strict company policy requires collection follow-up before approving new vehicle dispatch loads.
            </p>

            <div className="border rounded overflow-hidden mb-4">
              <table className="w-full text-xs text-left">
                <thead className="bg-gray-100 text-gray-700 font-semibold border-b">
                  <tr>
                    <th className="py-2 px-3">Customer</th>
                    <th className="py-2 px-3">Phone</th>
                    <th className="py-2 px-3 text-right">Overdue (&gt;30d)</th>
                    <th className="py-2 px-3 text-right">Total O/S</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {debtorAgeing.filter(d => d.isOverdue).map((d) => (
                    <tr key={d.customerPartyId} className="hover:bg-red-50/40">
                      <td className="py-2 px-3 font-semibold text-navy-800">{d.customerName}</td>
                      <td className="py-2 px-3 text-gray-600">{d.customerPhone}</td>
                      <td className="py-2 px-3 text-right font-bold text-red-600">
                        ₹ {(d.bucket31To60 + d.bucket61To90 + d.bucket90Plus).toLocaleString('en-IN')}
                      </td>
                      <td className="py-2 px-3 text-right font-mono font-medium">
                        ₹ {d.totalOutstanding.toLocaleString('en-IN')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex justify-between items-center pt-2">
              <span className="text-[11px] text-gray-500">
                Acknowledged by: <strong>{user?.fullName}</strong>
              </span>
              <button
                type="button"
                onClick={() => setShowOverdueModal(false)}
                className="px-4 py-2 bg-navy-800 hover:bg-navy-900 text-white font-semibold rounded text-xs shadow flex items-center gap-1.5"
              >
                Acknowledge & Proceed to Dashboard
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
