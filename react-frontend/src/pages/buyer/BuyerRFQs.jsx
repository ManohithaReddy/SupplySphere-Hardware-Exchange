import React from 'react';
import { Link } from 'react-router-dom';
import { Plus, Search, Layers } from 'lucide-react';
import RFQCard from '../../components/cards/RFQCard';

export const BuyerRFQs = () => {
  // Mock Buyer RFQs List
  const rfqs = [
    { id: 'RFQ-2026-004', productName: 'Intel Core i9-14900K Desktop CPU', quantity: '100 units', createdDate: '2026-06-05', quotationsCount: 6, targetPrice: 45000, status: 'UNDER_REVIEW' },
    { id: 'RFQ-2026-005', productName: 'Samsung 990 PRO 2TB NVMe SSD', quantity: '250 units', createdDate: '2026-06-07', quotationsCount: 4, targetPrice: 15000, status: 'UNDER_REVIEW' },
    { id: 'RFQ-2026-002', productName: 'ASUS ROG Strix GeForce RTX 4080', quantity: '20 units', createdDate: '2026-06-03', quotationsCount: 5, targetPrice: 105000, status: 'QUOTED' },
    { id: 'RFQ-2026-001', productName: 'Cisco Catalyst 9300 Switch', quantity: '5 units', createdDate: '2026-05-29', quotationsCount: 8, targetPrice: 340000, status: 'CLOSED' }
  ];

  return (
    <div className="space-y-6 font-sans">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-800">My RFQs</h1>
          <p className="text-xs text-gray-500 mt-1">Manage bulk procurement campaigns and monitor incoming vendor bids.</p>
        </div>
        
        <Link
          to="/rfq-create"
          className="bg-primary hover:bg-primary-dark text-white font-bold text-sm px-4 py-2 rounded flex items-center gap-1.5 shadow-sm transition-all select-none"
        >
          <Plus className="h-4 w-4" /> Create Sourcing RFQ
        </Link>
      </div>

      {/* Filter and Search header */}
      <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="text-xs font-semibold text-gray-500">
          Viewing <span className="text-sm font-black text-gray-800">{rfqs.length}</span> sourcing campaigns
        </div>
        <div className="relative w-full md:w-64">
          <input
            type="text"
            placeholder="Search RFQs..."
            className="w-full pl-9 pr-3 py-1.5 border border-gray-300 rounded text-xs focus:outline-none focus:ring-1 focus:ring-primary focus:bg-white bg-gray-50 text-gray-700"
          />
          <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-gray-400" />
        </div>
      </div>

      {/* RFQ Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {rfqs.map((rfq) => (
          <RFQCard key={rfq.id} rfq={rfq} />
        ))}
      </div>
    </div>
  );
};

export default BuyerRFQs;
