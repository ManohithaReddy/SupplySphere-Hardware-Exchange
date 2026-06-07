import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Star, ShieldCheck, ArrowLeft, Calendar, FileSpreadsheet, Check, MessageSquare } from 'lucide-react';
import { formatCurrency, formatDate } from '../../utils/helpers';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';

export const BuyerRFQDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [rfqStatus, setRfqStatus] = useState('UNDER_REVIEW');

  const rfq = {
    id: id || 'RFQ-2026-004',
    title: 'Bulk Sourcing Core i9 Nodes',
    productName: 'Intel Core i9-14900K Desktop CPU',
    quantity: 100,
    targetPrice: 44000,
    createdDate: '2026-06-05',
    deadline: '2026-06-25',
    fob: 'DDP',
    payment: 'Net 30 Days',
    gstin: '29AAACI9876D1ZS',
    specs: 'LGA1700 sockets compatibility. Must offer original warranty certificate for 3 years. Batch brand new original tray packing.'
  };

  const quotations = [
    {
      id: 'Q-9840',
      supplier: 'CompuParts India Pvt. Ltd.',
      rating: 4.8,
      orders: 12400,
      unitPrice: 43500,
      deliveryDays: '4 Days',
      paymentTerms: 'Net 30 Days',
      badge: '🏆 Lowest Bid',
      badgeColor: 'success'
    },
    {
      id: 'Q-9842',
      supplier: 'MicroHard Technologies',
      rating: 4.7,
      orders: 9800,
      unitPrice: 44000,
      deliveryDays: '3 Days',
      paymentTerms: 'Net 15 Days',
      badge: '⚡ Fastest Transit',
      badgeColor: 'primary'
    },
    {
      id: 'Q-9845',
      supplier: 'TechWave Hardware Co.',
      rating: 4.8,
      orders: 8900,
      unitPrice: 44800,
      deliveryDays: '5 Days',
      paymentTerms: 'Net 30 Days',
      badge: '',
      badgeColor: 'gray'
    }
  ];

  const handleAcceptQuote = (quote) => {
    if (confirm(`Accept quote from ${quote.supplier} at ${formatCurrency(quote.unitPrice)} per unit? This will create an Order and auto-reject others.`)) {
      setRfqStatus('CLOSED');
      localStorage.setItem('lastAcceptedSupplier', quote.supplier);
      localStorage.setItem('lastAcceptedPrice', quote.unitPrice * rfq.quantity);
      
      alert('Quotation Accepted successfully! Navigating to tracking screen.');
      navigate('/buyer/orders');
    }
  };

  return (
    <div className="space-y-6 font-sans">
      
      {/* Header back button */}
      <div className="flex items-center gap-4">
        <Link to="/buyer/rfqs" className="text-gray-500 hover:text-primary transition-colors">
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div>
          <h1 className="text-2xl font-black text-gray-800">RFQ Bid Sourcing Comparison</h1>
          <p className="text-xs text-gray-500 mt-1">Review incoming vendor quote sheets side-by-side.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
        
        {/* Left column: Original RFQ Specifications */}
        <div className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm space-y-4">
          <h3 className="text-sm font-bold text-gray-800 border-b border-gray-100 pb-2 uppercase tracking-wide">
            RFQ Details
          </h3>
          
          <div className="space-y-3 text-xs font-semibold text-gray-600">
            <div>
              <span className="text-gray-400 block mb-0.5">Campaign Reference</span>
              <span className="text-gray-800">{rfq.title}</span>
            </div>
            <div>
              <span className="text-gray-400 block mb-0.5">Sourcing ID</span>
              <span className="text-primary font-bold">{rfq.id}</span>
            </div>
            <div>
              <span className="text-gray-400 block mb-0.5">Hardware Item</span>
              <span className="text-gray-800">{rfq.productName}</span>
            </div>
            <div>
              <span className="text-gray-400 block mb-0.5">Volume Needed</span>
              <span className="text-gray-800">{rfq.quantity} Units</span>
            </div>
            <div>
              <span className="text-gray-400 block mb-0.5">Target unit Cost</span>
              <span className="text-gray-800">{formatCurrency(rfq.targetPrice)}</span>
            </div>
            <div>
              <span className="text-gray-400 block mb-0.5">Delivery Deadline</span>
              <span className="text-gray-800">{formatDate(rfq.deadline)}</span>
            </div>
            <div>
              <span className="text-gray-400 block mb-0.5">FOB / Payment Options</span>
              <span className="text-gray-800">{rfq.fob} / {rfq.payment}</span>
            </div>
            <div>
              <span className="text-gray-400 block mb-0.5">RFQ Status</span>
              <Badge status={rfqStatus} />
            </div>
          </div>
        </div>

        {/* Right column: Quotation Comparison Table */}
        <div className="lg:col-span-3 bg-white border border-gray-200 rounded-lg p-6 shadow-sm space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wide">
              Vendor Quotation bids
            </h3>
            <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100">
              {quotations.length} Bids Received
            </span>
          </div>

          <div className="overflow-x-auto border border-gray-100 rounded-md">
            <table className="w-full border-collapse text-left text-xs font-medium">
              <thead className="bg-gray-50 border-b border-gray-200 text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                <tr>
                  <th className="px-4 py-3">Supplier / Rating</th>
                  <th className="px-4 py-3 text-right">Unit Price (INR)</th>
                  <th className="px-4 py-3 text-right">Base Subtotal</th>
                  <th className="px-4 py-3 text-right">Total (inc 18% GST)</th>
                  <th className="px-4 py-3 text-center">Delivery</th>
                  <th className="px-4 py-3 text-center">Terms Offered</th>
                  <th className="px-4 py-3">Award Criteria</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 text-gray-700">
                {quotations.map((quote) => {
                  const subtotal = quote.unitPrice * rfq.quantity;
                  const totalGst = Math.round(subtotal * 1.18);
                  
                  return (
                    <tr key={quote.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-4 py-4">
                        <div className="font-bold text-gray-800">{quote.supplier}</div>
                        <div className="flex items-center gap-0.5 text-[10px] text-gray-400 mt-1">
                          <Star className="h-3 w-3 fill-current text-amber-400" />
                          <span>{quote.rating} ({quote.orders}+ orders)</span>
                        </div>
                      </td>
                      <td className="px-4 py-4 text-right font-bold text-primary">
                        {formatCurrency(quote.unitPrice)}
                      </td>
                      <td className="px-4 py-4 text-right">{formatCurrency(subtotal)}</td>
                      <td className="px-4 py-4 text-right font-bold text-gray-800">
                        {formatCurrency(totalGst)}
                      </td>
                      <td className="px-4 py-4 text-center font-bold text-gray-800">{quote.deliveryDays}</td>
                      <td className="px-4 py-4 text-center">{quote.paymentTerms}</td>
                      <td className="px-4 py-4">
                        {quote.badge && (
                          <span className={`inline-flex px-2 py-0.5 rounded text-[10px] font-bold border
                            ${quote.badgeColor === 'success' ? 'bg-emerald-50 text-emerald-800 border-emerald-200' : 'bg-blue-50 text-blue-800 border-blue-200'}
                          `}>
                            {quote.badge}
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-4 text-right">
                        {rfqStatus === 'CLOSED' ? (
                          <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wide">RFQ Closed</span>
                        ) : (
                          <div className="flex justify-end gap-2">
                            <Button
                              variant="success"
                              size="sm"
                              className="font-bold"
                              onClick={() => handleAcceptQuote(quote)}
                            >
                              Accept
                            </Button>
                            <Link
                              to="/register"
                              className="inline-flex items-center justify-center p-2 border border-gray-300 hover:border-primary text-gray-500 hover:text-primary rounded bg-white transition-colors"
                            >
                              <MessageSquare className="h-4 w-4" />
                            </Link>
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="bg-slate-50 border border-gray-200 p-4 rounded-lg flex gap-3 text-xs leading-relaxed text-gray-600 font-medium">
            <ShieldCheck className="h-5 w-5 text-primary-light flex-shrink-0" />
            <p>
              Accepting a supplier's bid will automatically reject all other quotations. An Order and a PDF Invoice containing standard 18% GST will be created immediately under the name of the selected supplier.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default BuyerRFQDetails;
