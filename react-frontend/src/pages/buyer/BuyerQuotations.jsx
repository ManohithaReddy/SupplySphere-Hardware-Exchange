import React from 'react';
import { Link } from 'react-router-dom';
import { Layers } from 'lucide-react';
import { formatCurrency } from '../../utils/helpers';
import Badge from '../../components/common/Badge';

export const BuyerQuotations = () => {
  const quotations = [
    { id: 'Q-9840', rfqId: 'RFQ-2026-004', product: 'Intel Core i9-14900K Desktop CPU', supplier: 'CompuParts India Pvt. Ltd.', unitPrice: 43500, delivery: '4 Days', status: 'PENDING' },
    { id: 'Q-9842', rfqId: 'RFQ-2026-004', product: 'Intel Core i9-14900K Desktop CPU', supplier: 'MicroHard Technologies', unitPrice: 44000, delivery: '3 Days', status: 'PENDING' },
    { id: 'Q-9832', rfqId: 'RFQ-2026-002', product: 'ASUS ROG Strix GeForce RTX 4080', supplier: 'CompuParts India Pvt. Ltd.', unitPrice: 104500, delivery: '5 Days', status: 'ACCEPTED' },
    { id: 'Q-9810', rfqId: 'RFQ-2026-001', product: 'Cisco Catalyst 9300 Switch', supplier: 'NetSwitch Solutions', unitPrice: 340000, delivery: '6 Days', status: 'REJECTED' }
  ];

  return (
    <div className="space-y-6 font-sans">
      <div>
        <h1 className="text-2xl font-black text-gray-800">Incoming Quotations</h1>
        <p className="text-xs text-gray-500 mt-1">Review all quotes submitted by distributors for your active RFQs.</p>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-gray-50 border-b border-gray-200 text-xs font-bold text-gray-400 uppercase tracking-wider">
              <tr>
                <th className="px-6 py-3">Quote ID</th>
                <th className="px-6 py-3">RFQ ID</th>
                <th className="px-6 py-3">Hardware Sourced</th>
                <th className="px-6 py-3">Supplier Name</th>
                <th className="px-6 py-3 text-right">Unit Price</th>
                <th className="px-6 py-3 text-center">Delivery Time</th>
                <th className="px-6 py-3">Sourcing Status</th>
                <th className="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 text-gray-700 font-medium text-xs">
              {quotations.map((quote) => (
                <tr key={quote.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4 font-bold text-gray-800">{quote.id}</td>
                  <td className="px-6 py-4">
                    <Link to={`/buyer/rfqs/${quote.rfqId}`} className="text-primary hover:underline font-bold">
                      {quote.rfqId}
                    </Link>
                  </td>
                  <td className="px-6 py-4 font-bold text-gray-800">{quote.product}</td>
                  <td className="px-6 py-4">{quote.supplier}</td>
                  <td className="px-6 py-4 text-right text-primary font-bold">{formatCurrency(quote.unitPrice)}</td>
                  <td className="px-6 py-4 text-center">{quote.delivery}</td>
                  <td className="px-6 py-4">
                    <Badge status={quote.status} />
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Link
                      to={`/buyer/rfqs/${quote.rfqId}`}
                      className="bg-primary hover:bg-primary-dark text-white font-bold text-[11px] px-3 py-1.5 rounded shadow-sm inline-block select-none"
                    >
                      Compare Bids
                    </Link>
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

export default BuyerQuotations;
