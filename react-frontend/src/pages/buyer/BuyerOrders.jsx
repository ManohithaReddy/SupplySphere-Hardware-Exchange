import React, { useState, useEffect } from 'react';
import { Layers, FileText, CheckCircle, Package, Truck, ClipboardCheck } from 'lucide-react';
import { formatCurrency, formatDate } from '../../utils/helpers';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import FormModal from '../../components/modals/FormModal';

export const BuyerOrders = () => {
  const [selectedOrderIdx, setSelectedOrderIdx] = useState(0);
  const [invoiceOpen, setInvoiceOpen] = useState(false);
  const [orders, setOrders] = useState([
    { id: 'ORD-2026-8940', supplier: 'CompuParts India Pvt. Ltd.', item: 'Intel Core i9-14900K Bulk', qty: 100, unitPrice: 43500, date: '2026-06-08', status: 'PACKED', carrier: 'BlueDart Express', trackNum: 'BLD-8874-9980', statusDesc: 'Hardware parts are packed in warehouse. Awaiting BlueDart courier pickup.' },
    { id: 'ORD-2026-8932', supplier: 'MicroHard Technologies', item: 'ASUS ROG Strix GeForce RTX 4080', qty: 20, unitPrice: 105000, date: '2026-06-04', status: 'DELIVERED', carrier: 'DHL Express', trackNum: 'DHL-9844-1299', statusDesc: 'Shipment delivered to warehouse B2. Accepted by store manager.' },
    { id: 'ORD-2026-8910', supplier: 'NetSwitch Solutions', item: 'Cisco Catalyst 9300 Switch', qty: 5, unitPrice: 340000, date: '2026-05-29', status: 'SHIPPED', carrier: 'Delhivery B2B', trackNum: 'DEL-3420-5690', statusDesc: 'In transit at Bengaluru hub. Estimated delivery tomorrow morning.' }
  ]);

  useEffect(() => {
    // Sync with localStorage accepted quote if present!
    const lastAcceptedSupplier = localStorage.getItem('lastAcceptedSupplier');
    const lastAcceptedPrice = localStorage.getItem('lastAcceptedPrice');

    if (lastAcceptedSupplier && lastAcceptedPrice) {
      const customPrice = parseInt(lastAcceptedPrice);
      const unitCost = customPrice / 100;

      setOrders((prev) => {
        const copy = [...prev];
        copy[0] = {
          id: 'ORD-2026-8940',
          supplier: lastAcceptedSupplier,
          item: 'Intel Core i9-14900K Bulk',
          qty: 100,
          unitPrice: unitCost,
          date: new Date().toISOString().split('T')[0],
          status: 'PENDING',
          carrier: 'Awaiting Dispatch',
          trackNum: 'Pending Assignment',
          statusDesc: 'Order placed successfully from accepted quote. Supplier is verifying warehouse inventories.'
        };
        return copy;
      });
    }
  }, []);

  const activeOrder = orders[selectedOrderIdx] || orders[0];
  const subtotal = activeOrder.qty * activeOrder.unitPrice;
  const cgst = Math.round(subtotal * 0.09);
  const sgst = Math.round(subtotal * 0.09);
  const totalPayable = subtotal + cgst + sgst;

  const statusMilestones = ['PENDING', 'CONFIRMED', 'PACKED', 'SHIPPED', 'DELIVERED'];
  const statusLabels = {
    PENDING: 'Order Placed',
    CONFIRMED: 'Supplier Confirmed',
    PACKED: 'Parts Packed',
    SHIPPED: 'Goods Dispatched',
    DELIVERED: 'Receipt Confirmed'
  };

  const getStepIndex = (status) => {
    return statusMilestones.indexOf(status);
  };

  const activeStepIdx = getStepIndex(activeOrder.status);

  return (
    <div className="space-y-6 font-sans">
      <div>
        <h1 className="text-2xl font-black text-gray-800">Sourcing Orders</h1>
        <p className="text-xs text-gray-500 mt-1">Monitor order logistics, carrier tracking, and download tax invoices.</p>
      </div>

      {/* ── TRACKER SECTION ── */}
      <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm space-y-6">
        <div className="flex justify-between items-center border-b pb-4">
          <div>
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Active Order Tracker</span>
            <h3 className="text-base font-extrabold text-gray-800">Order #{activeOrder.id}</h3>
          </div>
          <span className="text-xs font-semibold px-2.5 py-1 rounded bg-blue-50 text-primary border border-blue-100">
            {activeOrder.carrier}: {activeOrder.trackNum}
          </span>
        </div>

        {/* Horizontal Tracking Stepper */}
        <div className="flex flex-col md:flex-row justify-between gap-6 md:gap-4 relative pt-4">
          {statusMilestones.map((milestone, idx) => {
            const isCompleted = idx < activeStepIdx;
            const isActive = idx === activeStepIdx;
            return (
              <div key={milestone} className="flex-1 flex flex-row md:flex-col items-center gap-3 text-center relative">
                {/* Connector line */}
                {idx < statusMilestones.length - 1 && (
                  <div className={`hidden md:block absolute left-1/2 right-[-50%] top-4.5 h-0.5 -z-10
                    ${idx < activeStepIdx ? 'bg-success' : 'bg-gray-200'}
                  `}></div>
                )}

                <div className={`h-9 w-9 rounded-full flex items-center justify-center font-bold text-xs border-2 transition-all
                  ${isCompleted ? 'bg-success border-success text-white' : ''}
                  ${isActive ? 'bg-blue-50 border-primary text-primary ring-4 ring-blue-100' : ''}
                  ${!isCompleted && !isActive ? 'bg-white border-gray-300 text-gray-400' : ''}
                `}>
                  {isCompleted ? <CheckCircle className="h-5 w-5" /> : idx + 1}
                </div>

                <div>
                  <span className={`text-[10px] font-bold uppercase tracking-wider block
                    ${isCompleted ? 'text-success' : ''}
                    ${isActive ? 'text-primary' : ''}
                    ${!isCompleted && !isActive ? 'text-gray-400' : ''}
                  `}>
                    {milestone}
                  </span>
                  <span className="text-[10px] text-gray-400 font-medium block mt-0.5">
                    {statusLabels[milestone]}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Tracker Footer Alert panel */}
        <div className="bg-slate-50 border border-gray-200 p-4 rounded flex items-center justify-between gap-4 text-xs font-semibold">
          <div className="text-gray-700">
            <span className="font-extrabold text-gray-500 uppercase tracking-wide">Status Description: </span>
            <span className="font-medium text-gray-600">{activeOrder.statusDesc}</span>
          </div>
          <Button variant="outline" size="sm" className="font-bold flex items-center gap-1 shrink-0" onClick={() => setInvoiceOpen(true)}>
            <FileText className="h-4 w-4" /> View GST Invoice
          </Button>
        </div>
      </div>

      {/* ── ORDERS TABLE ── */}
      <h3 className="text-base font-bold text-gray-800 mb-4 uppercase tracking-wide">Sourcing Orders History</h3>
      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-gray-50 border-b border-gray-200 text-xs font-bold text-gray-400 uppercase tracking-wider">
              <tr>
                <th className="px-6 py-3">Order ID</th>
                <th className="px-6 py-3">Supplier Name</th>
                <th className="px-6 py-3">Placed Date</th>
                <th className="px-6 py-3 text-right">Base Subtotal</th>
                <th className="px-6 py-3 text-right">Total (inc 18% GST)</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 text-gray-700 font-medium text-xs">
              {orders.map((ord, idx) => {
                const base = ord.qty * ord.unitPrice;
                const total = Math.round(base * 1.18);
                return (
                  <tr
                    key={ord.id}
                    onClick={() => setSelectedOrderIdx(idx)}
                    className={`cursor-pointer transition-colors ${selectedOrderIdx === idx ? 'bg-blue-50/50' : 'hover:bg-slate-50/50'}`}
                  >
                    <td className="px-6 py-4 font-bold text-gray-800">{ord.id}</td>
                    <td className="px-6 py-4 text-primary font-bold">{ord.supplier}</td>
                    <td>{formatDate(ord.date)}</td>
                    <td className="px-6 py-4 text-right">{formatCurrency(base)}</td>
                    <td className="px-6 py-4 text-right font-bold text-gray-800">{formatCurrency(total)}</td>
                    <td className="px-6 py-4">
                      <Badge status={ord.status} />
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button
                        onClick={(e) => { e.stopPropagation(); setSelectedOrderIdx(idx); }}
                        className="text-primary hover:underline font-bold text-[11px]"
                      >
                        Track Shipment
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── GST INVOICE MODAL ── */}
      <FormModal isOpen={invoiceOpen} onClose={() => setInvoiceOpen(false)} title="GSTIN Sourcing Tax Invoice" maxWidth="max-w-2xl">
        <div className="space-y-6 font-sans">
          
          {/* Invoice Header */}
          <div className="flex justify-between items-start border-b-2 border-primary pb-4">
            <div>
              <div className="text-2xl font-black text-primary tracking-tight">TAX INVOICE</div>
              <div className="text-[10px] text-gray-400 mt-1 uppercase tracking-wider font-bold">Original Sourcing Document</div>
            </div>
            <div className="text-right text-[10px] text-gray-500 font-semibold space-y-0.5">
              <div className="text-sm font-black text-primary">Tech<span>Supply</span> Hub</div>
              <div>invoice@techsupplyhub.com</div>
              <div>CIN: U72200MH2019PTC123456</div>
            </div>
          </div>

          {/* Billing metadata */}
          <div className="grid grid-cols-2 gap-8 text-xs font-semibold text-gray-600">
            <div>
              <div className="text-primary font-bold uppercase mb-1.5 tracking-wide text-[10px]">Supplier Details</div>
              <div className="font-bold text-gray-800 text-sm">{activeOrder.supplier}</div>
              <div className="text-gray-500 font-medium leading-relaxed mt-1">
                Plot 45, Indiranagar Corporate Parks,<br />
                Bengaluru, Karnataka - 560038<br />
                <strong>GSTIN:</strong> 29AAACC1234Q1ZS
              </div>
            </div>
            <div>
              <div className="text-primary font-bold uppercase mb-1.5 tracking-wide text-[10px]">Buyer Details</div>
              <div className="font-bold text-gray-800 text-sm">Infosys Technologies Ltd.</div>
              <div className="text-gray-500 font-medium leading-relaxed mt-1">
                Warehouse B2, Electronic City, Phase 1,<br />
                Bengaluru, Karnataka - 560100<br />
                <strong>GSTIN:</strong> 29AAACI9876D1ZS
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 bg-gray-50 border border-gray-200 p-3 rounded text-xs font-semibold text-gray-600">
            <div>
              <div className="text-[9px] text-gray-400 uppercase tracking-wider">Invoice Number</div>
              <div className="font-bold text-gray-800 mt-0.5">INV-2026-{activeOrder.id.split('-')[2]}</div>
            </div>
            <div>
              <div className="text-[9px] text-gray-400 uppercase tracking-wider">Invoice Date</div>
              <div className="font-bold text-gray-800 mt-0.5">{formatDate(activeOrder.date)}</div>
            </div>
            <div>
              <div className="text-[9px] text-gray-400 uppercase tracking-wider">Payment Schedule</div>
              <div className="font-bold text-gray-800 mt-0.5">Net 30 Sourcing Accounts</div>
            </div>
          </div>

          {/* Table list */}
          <table className="w-full border-collapse text-left text-xs font-medium">
            <thead className="bg-gray-50 border-b border-gray-200 text-[10px] font-bold text-gray-400 uppercase tracking-wider">
              <tr>
                <th className="px-3 py-2">Item Sourced</th>
                <th className="px-3 py-2">HSN Code</th>
                <th className="px-3 py-2 text-right">Qty</th>
                <th className="px-3 py-2 text-right">Unit Price</th>
                <th className="px-3 py-2 text-right">GST Rate</th>
                <th className="px-3 py-2 text-right font-bold">Net Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-gray-700">
              <tr>
                <td className="px-3 py-3 font-bold text-gray-800">
                  {activeOrder.item} (Tray Sourcing Pack)
                </td>
                <td className="px-3 py-3">84733020</td>
                <td className="px-3 py-3 text-right font-bold">{activeOrder.qty}</td>
                <td className="px-3 py-3 text-right">{formatCurrency(activeOrder.unitPrice)}</td>
                <td className="px-3 py-3 text-right">18%</td>
                <td className="px-3 py-3 text-right font-bold text-gray-800">{formatCurrency(subtotal)}</td>
              </tr>
            </tbody>
          </table>

          {/* Grand totals */}
          <div className="w-64 ml-auto text-xs font-semibold text-gray-600 space-y-2 border-t pt-4">
            <div className="flex justify-between">
              <span>Net Sourcing Subtotal:</span>
              <span className="font-bold text-gray-800">{formatCurrency(subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span>Central GST (CGST 9%):</span>
              <span className="font-bold text-gray-800">{formatCurrency(cgst)}</span>
            </div>
            <div className="flex justify-between">
              <span>State GST (SGST 9%):</span>
              <span className="font-bold text-gray-800">{formatCurrency(sgst)}</span>
            </div>
            <div className="border-t border-primary pt-2 flex justify-between font-black text-sm text-primary">
              <span>Total Payable (INR):</span>
              <span>{formatCurrency(totalPayable)}</span>
            </div>
          </div>

          <div className="border-t pt-4 flex justify-between items-center text-[10px] text-gray-400 font-bold uppercase tracking-wider">
            <span>Generated electronically under B2B platform rules.</span>
            <Button variant="primary" size="sm" onClick={() => window.print()}>
              Print PDF
            </Button>
          </div>

        </div>
      </FormModal>

    </div>
  );
};

export default BuyerOrders;
