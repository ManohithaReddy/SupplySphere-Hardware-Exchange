import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, CheckCircle, FileText, Truck, ChevronRight } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import StatCard from '../../components/cards/StatCard';
import Badge from '../../components/common/Badge';
import { formatCurrency } from '../../utils/helpers';

export const SupplierDashboard = () => {
  const revenueData = [
    { month: 'Jan', revenue: 150000 },
    { month: 'Feb', revenue: 320000 },
    { month: 'Mar', revenue: 280000 },
    { month: 'Apr', revenue: 410000 },
    { month: 'May', revenue: 760000 },
    { month: 'Jun', revenue: 1260000 }
  ];

  const recentBids = [
    { id: 'RFQ-2026-004', company: 'Infosys Sourcing', bid: 43500, date: '05-Jun-2026', status: 'PENDING' },
    { id: 'RFQ-2026-005', company: 'VIT University', bid: 14990, date: '07-Jun-2026', status: 'PENDING' }
  ];

  return (
    <div className="space-y-8 font-sans">
      
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-black text-gray-800">Supplier Sourcing Panel</h1>
        <p className="text-xs text-gray-500 mt-1">Monitor submitted quotation sheets, sales revenue, and components dispatches.</p>
      </div>

      {/* Stats Cards (Supplier DTO layout) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Quoted Value" value="₹32.45 Lakhs" changeText="15 active bids" changeType="neutral" icon={FileText} colorScheme="blue" />
        <StatCard title="Accepted Value" value="₹12.60 Lakhs" changeText="↑ 4 bids closed" changeType="up" icon={CheckCircle} colorScheme="green" />
        <StatCard title="Total Quotes Sent" value="42 Sheets" changeText="↑ 8 new this month" changeType="up" icon={ShoppingBag} colorScheme="purple" />
        <StatCard title="Pending Dispatches" value="5 Shipments" changeText="Requires warehouse pack" changeType="down" icon={Truck} colorScheme="amber" />
      </div>

      {/* Revenue Chart & Bids grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Sales Chart (Recharts) */}
        <div className="lg:col-span-2 bg-white border border-gray-200 rounded-lg p-5 shadow-sm space-y-4">
          <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wide">Monthly Sourcing Revenue</h3>
          <div className="h-64 w-full text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                <XAxis dataKey="month" tickLine={false} axisLine={false} stroke="#94A3B8" />
                <YAxis tickLine={false} axisLine={false} stroke="#94A3B8" tickFormatter={(v) => `₹${v/1000}k`} />
                <Tooltip formatter={(v) => formatCurrency(v)} cursor={{ fill: '#F8FAFC' }} />
                <Bar dataKey="revenue" fill="#10B981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent submitted bids */}
        <div className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm space-y-4 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wide">Recent Price Proposals</h3>
              <Link to="/supplier/rfqs" className="text-xs font-bold text-primary hover:underline flex items-center">
                Marketplace <ChevronRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="divide-y divide-gray-100">
              {recentBids.map((bid) => (
                <div key={bid.id} className="py-3 flex justify-between items-start text-xs font-semibold">
                  <div>
                    <span className="font-bold text-gray-800 block">{bid.id}</span>
                    <span className="text-[10px] text-gray-400 mt-1 block">
                      Client: {bid.company} | Bid: <strong className="text-primary">{formatCurrency(bid.bid)}</strong>
                    </span>
                  </div>
                  <Badge status={bid.status} />
                </div>
              ))}
            </div>
          </div>

          <div className="bg-slate-50 border border-gray-200 p-3.5 rounded text-xs leading-relaxed text-gray-500 font-medium">
            Active distributors can monitor open market RFQs to propose pricing sheets and secure delivery contracts.
          </div>
        </div>

      </div>
    </div>
  );
};

export default SupplierDashboard;
