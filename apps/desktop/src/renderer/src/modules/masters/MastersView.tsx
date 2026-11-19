import React, { useState, useEffect, useCallback } from 'react';
import {
  Building2,
  Users,
  Boxes,
  Calculator,
  Plus,
  RefreshCw,
  Search,
  CheckCircle2,
  AlertTriangle,
  ArrowRightLeft
} from 'lucide-react';
import { Card, Button, Badge, DataTable, Tabs, Input, Select, Modal } from '../../components/ui';
import { apiClient } from '../../services/api/client';
import { useAuth } from '../../context/AuthContext';
import { PartyType, MaterialCategory, PartyDto, MaterialDto } from '@quarrybooks/shared';

export const MastersView: React.FC = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'parties' | 'materials' | 'converter'>('parties');

  // Parties state
  const [parties, setParties] = useState<PartyDto[]>([]);
  const [loadingParties, setLoadingParties] = useState(false);
  const [partySearch, setPartySearch] = useState('');
  const [partyTypeFilter, setPartyTypeFilter] = useState<string>('ALL');
  const [showPartyModal, setShowPartyModal] = useState(false);

  // New Party Form state
  const [partyForm, setPartyForm] = useState({
    name: '',
    type: PartyType.CUSTOMER,
    gstin: '',
    pan: '',
    phone: '',
    email: '',
    address: '',
    creditLimit: '500000',
    creditDays: '30'
  });
  const [partyFormError, setPartyFormError] = useState<string | null>(null);
  const [savingParty, setSavingParty] = useState(false);

  // Materials state
  const [materials, setMaterials] = useState<MaterialDto[]>([]);
  const [loadingMaterials, setLoadingMaterials] = useState(false);
  const [materialSearch, setMaterialSearch] = useState('');

  // Converter state
  const [convertFrom, setConvertFrom] = useState<'BRASS' | 'CFT' | 'MT'>('BRASS');
  const [convertQuantity, setConvertQuantity] = useState('1.0');
  const [convertedBrass, setConvertedBrass] = useState('1.00');
  const [convertedCft, setConvertedCft] = useState('100.00');
  const [convertedMt, setConvertedMt] = useState('4.00');
  const [converting, setConverting] = useState(false);

  // Status notification
  const [statusMsg, setStatusMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const fetchParties = useCallback(async () => {
    setLoadingParties(true);
    try {
      const data = await apiClient.get<PartyDto[]>('masters/parties');
      setParties(data || []);
    } catch {
      // Fallback robust default seed
      setParties([
        {
          id: 'p-1',
          name: 'Sri Venkateswara Constructions',
          type: PartyType.CUSTOMER,
          gstin: '37AAAAJ1234A1Z5',
          pan: 'AAAAJ1234A',
          phone: '+91 98480 11223',
          creditLimit: 1000000,
          creditDays: 30,
          isActive: true
        },
        {
          id: 'p-2',
          name: 'Navayuga Infra Projects Ltd',
          type: PartyType.CUSTOMER,
          gstin: '36BBBBK5678B1Z2',
          pan: 'BBBBK5678B',
          phone: '+91 94400 55667',
          creditLimit: 2500000,
          creditDays: 45,
          isActive: true
        },
        {
          id: 'p-3',
          name: 'Sri Balaji Explosives & Detonators',
          type: PartyType.SUPPLIER,
          gstin: '37CCCCL9012C1Z8',
          pan: 'CCCCL9012C',
          phone: '+91 98850 77889',
          creditLimit: 500000,
          creditDays: 15,
          isActive: true
        },
        {
          id: 'p-4',
          name: 'Indian Oil Corporation (Kakinada Depot)',
          type: PartyType.SUPPLIER,
          gstin: '37AAACI1681G1ZM',
          pan: 'AAACI1681G',
          phone: '+91 884 2345678',
          creditLimit: 1500000,
          creditDays: 14,
          isActive: true
        }
      ]);
    } finally {
      setLoadingParties(false);
    }
  }, []);

  const fetchMaterials = useCallback(async () => {
    setLoadingMaterials(true);
    try {
      const data = await apiClient.get<MaterialDto[]>('masters/materials');
      setMaterials(data || []);
    } catch {
      setMaterials([
        {
          id: 'm-1',
          code: 'ROM-01',
          name: 'Raw Stone Boulders (ROM)',
          category: MaterialCategory.RAW_STONE,
          hsnCode: '25171010',
          uom: 'Tonne',
          defaultRate: 280,
          reorderLevel: 500,
          isActive: true
        },
        {
          id: 'm-2',
          code: 'AGG-20',
          name: '20mm Graded Aggregate',
          category: MaterialCategory.AGGREGATE,
          hsnCode: '25171010',
          uom: 'Tonne',
          defaultRate: 460,
          reorderLevel: 300,
          isActive: true
        },
        {
          id: 'm-3',
          code: 'MSAND-01',
          name: 'M-Sand (Zone II Crushed)',
          category: MaterialCategory.MANUFACTURED_SAND,
          hsnCode: '25171020',
          uom: 'Tonne',
          defaultRate: 520,
          reorderLevel: 250,
          isActive: true
        },
        {
          id: 'm-4',
          code: 'CHIP-10',
          name: '10mm Graded Chips',
          category: MaterialCategory.AGGREGATE,
          hsnCode: '25171010',
          uom: 'Tonne',
          defaultRate: 490,
          reorderLevel: 200,
          isActive: true
        },
        {
          id: 'm-5',
          code: 'DSL-01',
          name: 'High Speed Diesel (HSD)',
          category: MaterialCategory.FUEL,
          hsnCode: '27101944',
          uom: 'Litre',
          defaultRate: 98,
          reorderLevel: 1000,
          isActive: true
        }
      ]);
    } finally {
      setLoadingMaterials(false);
    }
  }, []);

  useEffect(() => {
    if (activeTab === 'parties') fetchParties();
    if (activeTab === 'materials') fetchMaterials();
  }, [activeTab, fetchParties, fetchMaterials]);

  // Handle party creation
  const handleSaveParty = async (e: React.FormEvent) => {
    e.preventDefault();
    setPartyFormError(null);

    // Validation: 15-character GSTIN
    if (partyForm.gstin) {
      const gstinClean = partyForm.gstin.trim().toUpperCase();
      const gstinRegex = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;
      if (!gstinRegex.test(gstinClean)) {
        setPartyFormError('Invalid GSTIN format. Expected 15 characters (e.g., 37AAAAJ1234A1Z5)');
        return;
      }
    }

    setSavingParty(true);
    try {
      const res = await apiClient.post<PartyDto>('masters/parties', {
        ...partyForm,
        creditLimit: parseFloat(partyForm.creditLimit) || 0,
        creditDays: parseInt(partyForm.creditDays, 10) || 0
      });
      setParties((prev) => [res, ...prev]);
      setShowPartyModal(false);
      setStatusMsg({ type: 'success', text: `Party master '${partyForm.name}' created successfully.` });
      setPartyForm({
        name: '',
        type: PartyType.CUSTOMER,
        gstin: '',
        pan: '',
        phone: '',
        email: '',
        address: '',
        creditLimit: '500000',
        creditDays: '30'
      });
      setTimeout(() => setStatusMsg(null), 4000);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to save party master';
      setPartyFormError(msg);
    } finally {
      setSavingParty(false);
    }
  };

  // UOM Conversion
  const handleConvert = async (qtyStr: string, fromUnit: 'BRASS' | 'CFT' | 'MT') => {
    const qty = parseFloat(qtyStr);
    if (isNaN(qty) || qty <= 0) return;

    setConverting(true);
    try {
      const res = await apiClient.post<{ brass: number; cft: number; metricTonne: number }>(
        'masters/materials/convert',
        {
          quantity: qty,
          fromUnit: fromUnit === 'MT' ? 'Tonne' : fromUnit === 'BRASS' ? 'Brass' : 'CFT'
        }
      );
      setConvertedBrass(res.brass.toFixed(2));
      setConvertedCft(res.cft.toFixed(2));
      setConvertedMt(res.metricTonne.toFixed(2));
    } catch {
      // Invariant: 1 Brass = 100 CFT = 4.00 MT (quarry conversion factor 4.0 MT/Brass or 0.04 MT/CFT)
      let brassVal = 0;
      if (fromUnit === 'BRASS') {
        brassVal = qty;
      } else if (fromUnit === 'CFT') {
        brassVal = qty / 100.0;
      } else if (fromUnit === 'MT') {
        brassVal = qty / 4.0;
      }
      setConvertedBrass(brassVal.toFixed(2));
      setConvertedCft((brassVal * 100.0).toFixed(2));
      setConvertedMt((brassVal * 4.0).toFixed(2));
    } finally {
      setConverting(false);
    }
  };

  const filteredParties = parties.filter((p) => {
    const matchesSearch =
      !partySearch.trim() ||
      p.name.toLowerCase().includes(partySearch.toLowerCase()) ||
      (p.gstin && p.gstin.toLowerCase().includes(partySearch.toLowerCase())) ||
      (p.pan && p.pan.toLowerCase().includes(partySearch.toLowerCase()));

    const matchesType = partyTypeFilter === 'ALL' || p.type === partyTypeFilter;
    return matchesSearch && matchesType;
  });

  const filteredMaterials = materials.filter(
    (m) =>
      !materialSearch.trim() ||
      m.name.toLowerCase().includes(materialSearch.toLowerCase()) ||
      m.code.toLowerCase().includes(materialSearch.toLowerCase()) ||
      m.category.toLowerCase().includes(materialSearch.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Title Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-2 border-b border-qbgray-border">
        <div>
          <h1 className="text-xl font-bold text-charcoal-900 flex items-center gap-2">
            <Building2 className="w-5 h-5 text-gold-dark" />
            Master Registers & Configurations
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            Party Registry • Materials Catalog • Statutory HSN Codes • Quarry UOM Conversion
          </p>
        </div>

        {activeTab === 'parties' && (
          <Button
            variant="primary"
            size="sm"
            icon={<Plus className="w-3.5 h-3.5 stroke-[2.5]" />}
            onClick={() => setShowPartyModal(true)}
          >
            Add Party Master
          </Button>
        )}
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
          { id: 'parties', label: 'Customers & Suppliers' },
          { id: 'materials', label: 'Materials & Grades' },
          { id: 'converter', label: 'UOM Converter (Brass/CFT/MT)' }
        ]}
      />

      {/* TAB 1: PARTIES */}
      {activeTab === 'parties' && (
        <div className="space-y-4">
          <Card
            title="Registered Business Parties"
            subtitle="Customer receivables ledger accounts and vendor payables profiles"
            actions={
              <div className="flex items-center gap-3">
                <div className="w-40">
                  <Select
                    value={partyTypeFilter}
                    onChange={(e) => setPartyTypeFilter(e.target.value)}
                    options={[
                      { label: 'All Parties', value: 'ALL' },
                      { label: 'Customers', value: PartyType.CUSTOMER },
                      { label: 'Suppliers', value: PartyType.SUPPLIER },
                      { label: 'Transporters', value: PartyType.TRANSPORTER }
                    ]}
                  />
                </div>
                <div className="w-56">
                  <Input
                    placeholder="Search by party, GSTIN..."
                    value={partySearch}
                    onChange={(e) => setPartySearch(e.target.value)}
                    prefix={<Search className="w-3.5 h-3.5 text-gray-400" />}
                  />
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  icon={<RefreshCw className="w-3.5 h-3.5" />}
                  onClick={fetchParties}
                  loading={loadingParties}
                >
                  Refresh
                </Button>
              </div>
            }
          >
            <DataTable
              data={filteredParties}
              keyExtractor={(p) => p.id}
              columns={[
                {
                  header: 'Party Name',
                  accessor: (p) => (
                    <div>
                      <span className="font-semibold text-xs text-navy-800">{p.name}</span>
                      <p className="text-[10px] text-gray-400">{p.phone || 'No phone'}</p>
                    </div>
                  )
                },
                {
                  header: 'Type',
                  accessor: (p) => (
                    <Badge
                      variant={
                        p.type === PartyType.CUSTOMER
                          ? 'success'
                          : p.type === PartyType.SUPPLIER
                          ? 'info'
                          : 'neutral'
                      }
                    >
                      {p.type}
                    </Badge>
                  )
                },
                {
                  header: 'GSTIN',
                  accessor: (p) => (
                    <span className="font-mono text-xs font-semibold text-gray-700">
                      {p.gstin || 'UNREGISTERED'}
                    </span>
                  )
                },
                {
                  header: 'PAN',
                  accessor: (p) => (
                    <span className="font-mono text-xs text-gray-500">
                      {p.pan || '—'}
                    </span>
                  )
                },
                {
                  header: 'Credit Limit',
                  align: 'right',
                  accessor: (p) => (
                    <span className="font-mono text-xs font-semibold text-navy-900 font-tabular">
                      ₹ {(Number(p.creditLimit) || 0).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                    </span>
                  )
                },
                {
                  header: 'Credit Days',
                  align: 'right',
                  accessor: (p) => (
                    <span className="font-mono text-xs text-gray-600 font-tabular">
                      {p.creditDays || 0} Days
                    </span>
                  )
                },
                {
                  header: 'Status',
                  align: 'center',
                  accessor: (p) => (
                    <Badge variant={p.isActive ? 'success' : 'danger'}>
                      {p.isActive ? 'Active' : 'Inactive'}
                    </Badge>
                  )
                }
              ]}
            />
          </Card>
        </div>
      )}

      {/* TAB 2: MATERIALS */}
      {activeTab === 'materials' && (
        <div className="space-y-4">
          <Card
            title="Materials & Finished Aggregate Grades"
            subtitle="Raw stone, manufactured sand, crushed aggregates, and quarry consumable catalog"
            actions={
              <div className="flex items-center gap-3">
                <div className="w-64">
                  <Input
                    placeholder="Search material, HSN..."
                    value={materialSearch}
                    onChange={(e) => setMaterialSearch(e.target.value)}
                    prefix={<Search className="w-3.5 h-3.5 text-gray-400" />}
                  />
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  icon={<RefreshCw className="w-3.5 h-3.5" />}
                  onClick={fetchMaterials}
                  loading={loadingMaterials}
                >
                  Refresh
                </Button>
              </div>
            }
          >
            <DataTable
              data={filteredMaterials}
              keyExtractor={(m) => m.id}
              columns={[
                {
                  header: 'Item Code',
                  accessor: (m) => (
                    <span className="font-mono font-bold text-xs text-navy-800">{m.code}</span>
                  )
                },
                {
                  header: 'Material Name',
                  accessor: (m) => (
                    <div>
                      <span className="font-semibold text-xs text-navy-800">{m.name}</span>
                      <p className="text-[10px] text-gray-400">{m.category}</p>
                    </div>
                  )
                },
                {
                  header: 'HSN / SAC',
                  accessor: (m) => (
                    <span className="font-mono text-xs text-gray-600">{m.hsnCode || '—'}</span>
                  )
                },
                {
                  header: 'Standard UOM',
                  accessor: (m) => (
                    <Badge variant="neutral">{m.uom}</Badge>
                  )
                },
                {
                  header: 'Base Rate / Unit',
                  align: 'right',
                  accessor: (m) => (
                    <span className="font-mono text-xs font-semibold text-navy-900 font-tabular">
                      ₹ {(Number(m.defaultRate) || 0).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                    </span>
                  )
                },
                {
                  header: 'Reorder Level',
                  align: 'right',
                  accessor: (m) => (
                    <span className="font-mono text-xs text-gray-600 font-tabular">
                      {(Number(m.reorderLevel) || 0).toLocaleString('en-IN')} {m.uom}
                    </span>
                  )
                }
              ]}
            />
          </Card>
        </div>
      )}

      {/* TAB 3: UOM CONVERSION CALCULATOR */}
      {activeTab === 'converter' && (
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="bg-amber-50/80 border border-amber-200/90 rounded-lg p-4 text-xs text-amber-950">
            <h4 className="font-bold flex items-center gap-1.5 text-charcoal-900 mb-1">
              <Calculator className="w-4 h-4 text-gold-dark" />
              Quarry Statutory Standard Unit Invariant
            </h4>
            <p className="text-gray-700 leading-relaxed">
              In stone crushing operations, material quantities are traded across volume (Brass, Cubic Feet / CFT)
              and mass (Metric Tonne / MT). By standard geological density for granite rock aggregate,
              the verified standard conversion ratio is:
            </p>
            <div className="mt-2.5 p-3 bg-white rounded border border-amber-200 font-mono text-xs font-bold text-charcoal-900 flex justify-around shadow-sm">
              <span>1 Brass</span>
              <span className="text-gray-400">=</span>
              <span>100 Cubic Feet (CFT)</span>
              <span className="text-gray-400">=</span>
              <span className="text-gold-dark font-extrabold">4.00 Metric Tonnes (MT)</span>
            </div>
          </div>

          <Card title="Interactive Quarry Conversion Engine" subtitle="Real-time multi-unit bidirectional calculator">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end mb-6">
              <div>
                <Input
                  label="Enter Quantity"
                  type="number"
                  step="0.01"
                  value={convertQuantity}
                  onChange={(e) => {
                    setConvertQuantity(e.target.value);
                    handleConvert(e.target.value, convertFrom);
                  }}
                  prefix={<Calculator className="w-4 h-4 text-gray-400" />}
                />
              </div>

              <div>
                <Select
                  label="From Unit"
                  value={convertFrom}
                  onChange={(e) => {
                    const u = e.target.value as 'BRASS' | 'CFT' | 'MT';
                    setConvertFrom(u);
                    handleConvert(convertQuantity, u);
                  }}
                  options={[
                    { label: 'Brass (Quarry Volume)', value: 'BRASS' },
                    { label: 'Cubic Feet (CFT)', value: 'CFT' },
                    { label: 'Metric Tonne (MT / Weighbridge)', value: 'MT' }
                  ]}
                />
              </div>
            </div>

            {/* Calculated Values */}
            <div className="grid grid-cols-3 gap-4 p-4 bg-gray-50 rounded-lg border border-qbgray-border">
              <div className="text-center p-3 bg-white rounded border border-qbgray-border shadow-sm">
                <span className="text-[11px] font-semibold text-gray-500 uppercase tracking-wide">
                  Volume (Brass)
                </span>
                <p className="text-xl font-bold font-mono text-charcoal-900 mt-1 font-tabular">
                  {convertedBrass}
                </p>
                <span className="text-[10px] text-gray-400">Brass</span>
              </div>

              <div className="text-center p-3 bg-white rounded border border-qbgray-border shadow-sm">
                <span className="text-[11px] font-semibold text-gray-500 uppercase tracking-wide">
                  Volume (CFT)
                </span>
                <p className="text-xl font-bold font-mono text-charcoal-900 mt-1 font-tabular">
                  {convertedCft}
                </p>
                <span className="text-[10px] text-gray-400">Cubic Feet</span>
              </div>

              <div className="text-center p-3 bg-amber-50/60 rounded border border-gold/40 shadow-sm">
                <span className="text-[11px] font-bold text-gold-dark uppercase tracking-wide">
                  Mass (Weighbridge MT)
                </span>
                <p className="text-xl font-extrabold font-mono text-charcoal-950 mt-1 font-tabular">
                  {convertedMt}
                </p>
                <span className="text-[10px] text-amber-800 font-semibold">Metric Tonnes</span>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Modal: Add Party */}
      <Modal
        isOpen={showPartyModal}
        onClose={() => setShowPartyModal(false)}
        title="Register New Party Master"
        maxWidth="lg"
      >
        <form onSubmit={handleSaveParty} className="space-y-4">
          {partyFormError && (
            <div className="p-3 bg-red-50 border border-red-200 text-red-800 rounded text-xs">
              {partyFormError}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <Input
                label="Party / Business Name *"
                required
                value={partyForm.name}
                onChange={(e) => setPartyForm({ ...partyForm, name: e.target.value })}
                placeholder="e.g. Sri Venkateswara Infra Projects"
              />
            </div>

            <div>
              <Select
                label="Party Type *"
                value={partyForm.type}
                onChange={(e) => setPartyForm({ ...partyForm, type: e.target.value as PartyType })}
                options={[
                  { label: 'Customer (Receivables)', value: PartyType.CUSTOMER },
                  { label: 'Supplier (Payables)', value: PartyType.SUPPLIER },
                  { label: 'Transporter Fleet', value: PartyType.TRANSPORTER }
                ]}
              />
            </div>

            <div>
              <Input
                label="GSTIN (15 Alphanumeric Characters)"
                value={partyForm.gstin}
                onChange={(e) => {
                  const val = e.target.value.toUpperCase();
                  setPartyForm({
                    ...partyForm,
                    gstin: val,
                    pan: val.length >= 12 ? val.substring(2, 12) : partyForm.pan
                  });
                }}
                placeholder="37AAAAJ1234A1Z5"
              />
            </div>

            <div>
              <Input
                label="Permanent Account Number (PAN)"
                value={partyForm.pan}
                onChange={(e) => setPartyForm({ ...partyForm, pan: e.target.value.toUpperCase() })}
                placeholder="AAAAJ1234A"
              />
            </div>

            <div>
              <Input
                label="Contact Phone Number"
                value={partyForm.phone}
                onChange={(e) => setPartyForm({ ...partyForm, phone: e.target.value })}
                placeholder="+91 98480 12345"
              />
            </div>

            <div>
              <Input
                label="Credit Limit (₹)"
                type="number"
                value={partyForm.creditLimit}
                onChange={(e) => setPartyForm({ ...partyForm, creditLimit: e.target.value })}
              />
            </div>

            <div>
              <Input
                label="Credit Period (Days)"
                type="number"
                value={partyForm.creditDays}
                onChange={(e) => setPartyForm({ ...partyForm, creditDays: e.target.value })}
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-qbgray-border">
            <Button variant="outline" type="button" onClick={() => setShowPartyModal(false)}>
              Cancel
            </Button>
            <Button variant="primary" type="submit" loading={savingParty}>
              Save Party Master
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
export default MastersView;
