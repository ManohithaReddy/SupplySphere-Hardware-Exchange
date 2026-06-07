import React from 'react';
import { Search } from 'lucide-react';
import { formatCurrency } from '../../utils/helpers';
import Badge from '../../components/common/Badge';

export const SupplierRFQs = () => {
  const marketplaceRfqs = [
    { id: 'RFQ-2026-004', company: 'Infosys Sourcing Hub', product: 'Intel Core i9-14900K Desktop CPU', qty: '100 units', target: 45000, date: '05-Jun-2026', yourBid: '₹47,200', bidStatus: 'PENDING' },
    { id: 'RFQ-2026-005', company: 'VIT University Procurement', product: 'Samsung 990 PRO 2TB NVMe SSD', qty: '250 units', target: 15000, date: '07-Jun-2026', yourBid: '₹14,990', bidStatus: 'PENDING' },
    { id: 'RFQ-2026-006', company: 'Wipro Hardware Desk', product: 'Corsair Vengeance DDR5 32GB RAM', qty: '500 units', target: 9000, date: '07-Jun-2026', yourBid: 'None', bidStatus: 'UNSUBMITTED' }
  ];

  const handlePlaceBid = (rfqId) => {
    const bidPrice = prompt(`Enter your unit bid price (INR) for ${rfqId}:`, '44800');
    if (bidPrice) {
      alert(`Quote of ₹${parseFloat(bidPrice).toLocaleString('en-IN')} per unit submitted successfully for ${rfqId}!`);
    }
  };

  return (
    <div className="space-y-6 font-sans">
      <div>
        <h1 className="text-2xl font-black text-gray-800">Marketplace RFQs</h1>
        <p className="text-xs text-gray-500 mt-1">Browse active open RFQs from corporate purchasers and submit competitive bids.</p>
      </div>

      {/* Filter and Search header */}
      <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="text-xs font-semibold text-gray-500">
          Viewing <span className="text-sm font-black text-gray-800">{marketplaceRfqs.length}</span> active market RFQs
        </div>
        <div className="relative w-full md:w-64">
          <input
            type="text"
            placeholder="Search open RFQs..."
            className="w-full pl-9 pr-3 py-1.5 border border-gray-300 rounded text-xs focus:outline-none focus:ring-1 focus:ring-primary focus:bg-white bg-gray-50 text-gray-700"
          />
          <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-gray-400" />
        </div>
      </div>

      {/* Sourcing Marketplace RFQ Table */}
      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-gray-50 border-b border-gray-200 text-xs font-bold text-gray-400 uppercase tracking-wider">
              <tr>
                <th className="px-6 py-3">RFQ ID</th>
                <th className="px-6 py-3">Client Sourcing Org</th>
                <th className="px-6 py-3">Product Requested</th>
                <th className="px-6 py-3">Qty Required</th>
                <th className="px-6 py-3">Target Unit Cost</th>
                <th className="px-6 py-3">Your Bid Price</th>
                <th className="px-6 py-3">Sourcing Status</th>
                <th className="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 text-gray-700 font-medium text-xs">
              {marketplaceRfqs.map((rfq) => (
                <tr key={rfq.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4 font-bold text-gray-800">{rfq.id}</td>
                  <td className="px-6 py-4">{rfq.company}</td>
                  <td className="px-6 py-4 font-bold text-gray-800">{rfq.product}</td>
                  <td className="px-6 py-4">{rfq.qty}</td>
                  <td className="px-6 py-4">{formatCurrency(rfq.target)}</td>
                  <td className="px-6 py-4 text-primary font-bold">{rfq.yourBid}</td>
                  <td className="px-6 py-4">
                    <Badge status={rfq.bidStatus} />
                  </td>
                  <td className="px-6 py-4 text-right">
                    {rfq.bidStatus === 'UNSUBMITTED' ? (
                      <button
                        onClick={() => handlePlaceBid(rfq.id)}
                        className="bg-primary hover:bg-primary-dark text-white font-bold text-[11px] px-3 py-1.5 rounded shadow-sm cursor-pointer"
                      >
                        Submit Quote
                      </button>
                    ) : (
                      <span className="text-[11px] text-gray-400 font-bold uppercase tracking-wide">Quote Sent</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default SupplierRFQs;
