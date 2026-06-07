import React, { useState } from 'react';
import { Layers, Globe, ShieldAlert, BarChart3, CheckCircle } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import StatCard from '../../components/cards/StatCard';
import Badge from '../../components/common/Badge';
import { formatCurrency, formatDate } from '../../utils/helpers';

export const AdminDashboard = () => {
  const [registrations, setRegistrations] = useState([
    { id: 1, name: 'SuperTron Distribution Ltd.', role: 'SUPPLIER', gstin: '27AAACS1234Q1ZS', location: 'Kolkata, WB', date: '2026-06-04', status: 'AWAITING_GST_VAT' },
    { id: 2, name: 'Wipro Sourcing Hub', role: 'BUYER', gstin: '29AAACW9988D1Z2', location: 'Bengaluru, KA', date: '2026-06-05', status: 'PENDING_EMAIL' },
    { id: 3, name: 'HCL Tech Procurement', role: 'BUYER', gstin: '09AAACH4567A2Z9', location: 'Noida, UP', date: '2026-06-07', status: 'AWAITING_GST_VAT' }
  ]);

  const platformVolumeData = [
    { month: 'Jan', volume: 800000 },
    { month: 'Feb', volume: 1400000 },
    { month: 'Mar', volume: 1100000 },
    { month: 'Apr', volume: 1900000 },
    { month: 'May', volume: 2200000 },
    { month: 'Jun', volume: 2840000 }
  ];

  const handleApprove = (id, name) => {
    alert(`Corporate registration for ${name} verified and approved successfully!`);
    setRegistrations((prev) => prev.filter((reg) => reg.id !== id));
  };

  return (
    <div className="space-y-8 font-sans">
      
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-black text-gray-800">Admin Platform Command</h1>
        <p className="text-xs text-gray-500 mt-1">Audit registrations, global trading volume, and enforce catalog sanity.</p>
      </div>

      {/* Stats Cards (Admin DTO aggregates) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Platform Quotes" value="1,480 Quotes" changeText="Across 320 global RFQs" changeType="neutral" icon={Globe} colorScheme="blue" />
        <StatCard title="Platform Volume (YTD)" value="₹2.84 Crores" changeText="↑ 18.2% month-on-month" changeType="up" icon={BarChart3} colorScheme="green" />
        <StatCard title="Active Corporates" value="186 Companies" changeText="↑ 12 pending approval" changeType="up" icon={Layers} colorScheme="purple" />
        <StatCard title="Verifications Queue" value="9 Pending" changeText="Requires GSTIN audit" changeType="down" icon={ShieldAlert} colorScheme="red" />
      </div>

      {/* Volume Chart & Approval Queue */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Volume Area Chart (Recharts) */}
        <div className="lg:col-span-2 bg-white border border-gray-200 rounded-lg p-5 shadow-sm space-y-4">
          <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wide">Platform Trading Volume</h3>
          <div className="h-64 w-full text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={platformVolumeData}>
                <defs>
                  <linearGradient id="colorVolume" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0F4C81" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#0F4C81" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                <XAxis dataKey="month" tickLine={false} axisLine={false} stroke="#94A3B8" />
                <YAxis tickLine={false} axisLine={false} stroke="#94A3B8" tickFormatter={(v) => `₹${v/100000}L`} />
                <Tooltip formatter={(v) => formatCurrency(v)} />
                <Area type="monotone" dataKey="volume" stroke="#0F4C81" strokeWidth={2.5} fillOpacity={1} fill="url(#colorVolume)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Corporate Verifications Queue */}
        <div className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm space-y-4 flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wide">Registration Audit</h3>
            
            <div className="divide-y divide-gray-100">
              {registrations.length > 0 ? (
                registrations.map((reg) => (
                  <div key={reg.id} className="py-3.5 flex justify-between items-start text-xs font-semibold gap-2">
                    <div className="min-w-0">
                      <span className="font-bold text-gray-800 truncate block">{reg.name}</span>
                      <span className="text-[10px] text-gray-400 mt-1 block">
                        Role: {reg.role} | GSTIN: {reg.gstin}
                      </span>
                    </div>
                    <div className="flex flex-col items-end gap-2 shrink-0">
                      <Badge status={reg.status} />
                      <button
                        onClick={() => handleApprove(reg.id, reg.name)}
                        className="bg-primary hover:bg-primary-dark text-white font-bold text-[10px] px-2 py-1 rounded cursor-pointer"
                      >
                        Approve
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="py-8 text-center text-gray-400 font-medium">
                  Queue clear! No pending verification audits.
                </div>
              )}
            </div>
          </div>

          <div className="bg-slate-50 border border-gray-200 p-3 rounded text-xs leading-relaxed text-gray-500 font-medium">
            Platform administrators must crosscheck GSTIN credentials with the national GST database before verification approvals.
          </div>
        </div>

      </div>
    </div>
  );
};

export default AdminDashboard;
