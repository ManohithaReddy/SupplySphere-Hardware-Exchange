import React from 'react';
import { Link } from 'react-router-dom';
import { FileText, CheckCircle, Clock, CreditCard, ChevronRight } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import StatCard from '../../components/cards/StatCard';
import Badge from '../../components/common/Badge';
import { formatCurrency } from '../../utils/helpers';

export const BuyerDashboard = () => {
  // Mock spend data
  const spendData = [
    { month: 'Jan', spend: 250000 },
    { month: 'Feb', spend: 420000 },
    { month: 'Mar', spend: 310000 },
    { month: 'Apr', spend: 180000 },
    { month: 'May', spend: 540000 },
    { month: 'Jun', spend: 1485000 }
  ];

  const activeRfqs = [
    { id: 'RFQ-2026-004', product: 'Intel Core i9-14900K Bulk', qty: '100 units', quotes: 6, status: 'UNDER_REVIEW' },
    { id: 'RFQ-2026-005', product: 'Samsung 990 PRO 2TB SSD', qty: '250 units', quotes: 4, status: 'UNDER_REVIEW' }
  ];

  return (
    <div className="space-y-8 font-sans">
      
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-black text-gray-800">Buyer Procurement Portal</h1>
        <p className="text-xs text-gray-500 mt-1">Review active procurement spends, verify vendor quotes, and monitor logistics.</p>
      </div>

      {/* Stats Cards (Buyer DTO details) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Quotations Received" value="28 Quotes" changeText="↑ 4 new this week" changeType="up" icon={FileText} colorScheme="blue" />
        <StatCard title="Accepted Quotations" value="8 Accepted" changeText="↑ 2 processed" changeType="up" icon={CheckCircle} colorScheme="green" />
        <StatCard title="Pending Review" value="12 Bids" changeText="Awaiting buyer review" changeType="neutral" icon={Clock} colorScheme="amber" />
        <StatCard title="Sourcing Spend (YTD)" value="₹14.85 Lakhs" changeText="₹2.4L saved (14%)" changeType="up" icon={CreditCard} colorScheme="purple" />
      </div>

      {/* Spend Chart & RFQ list grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Spend Chart (Recharts) */}
        <div className="lg:col-span-2 bg-white border border-gray-200 rounded-lg p-5 shadow-sm space-y-4">
          <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wide">Monthly Sourcing Spend</h3>
          <div className="h-64 w-full text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={spendData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                <XAxis dataKey="month" tickLine={false} axisLine={false} stroke="#94A3B8" />
                <YAxis tickLine={false} axisLine={false} stroke="#94A3B8" tickFormatter={(v) => `₹${v/1000}k`} />
                <Tooltip formatter={(v) => formatCurrency(v)} cursor={{ fill: '#F8FAFC' }} />
                <Bar dataKey="spend" fill="#0F4C81" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Active Sourcing Campaigns list */}
        <div className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm space-y-4 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wide">Active campaigns</h3>
              <Link to="/buyer/rfqs" className="text-xs font-bold text-primary hover:underline flex items-center">
                All RFQs <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
            
            <div className="divide-y divide-gray-100">
              {activeRfqs.map((rfq) => (
                <div key={rfq.id} className="py-3 flex justify-between items-start text-xs font-semibold">
                  <div>
                    <Link to={`/buyer/rfqs/${rfq.id}`} className="font-bold text-gray-800 hover:text-primary transition-colors block">
                      {rfq.product}
                    </Link>
                    <span className="text-[10px] text-gray-400 mt-1 block">Qty: {rfq.qty} | {rfq.quotes} quotes</span>
                  </div>
                  <Badge status={rfq.status} />
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-slate-50 border border-gray-200 p-3.5 rounded text-xs leading-relaxed text-gray-500 font-medium">
            Sourcing managers can click a campaign link to verify quotes and dispatch purchase orders.
          </div>
        </div>

      </div>
    </div>
  );
};

export default BuyerDashboard;
