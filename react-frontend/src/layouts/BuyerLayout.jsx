import React, { useState } from 'react';
import { Outlet, Link, NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, FileSpreadsheet, Percent, Receipt, Bell, User, LogOut, Menu, X } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

export const BuyerLayout = () => {
  const { user, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const navItems = [
    { to: '/buyer/dashboard', label: 'Overview', icon: LayoutDashboard },
    { to: '/buyer/rfqs', label: 'RFQs', icon: FileSpreadsheet },
    { to: '/buyer/quotations', label: 'Quotations', icon: Percent },
    { to: '/buyer/orders', label: 'Orders', icon: Receipt },
    { to: '/buyer/notifications', label: 'Notifications', icon: Bell },
    { to: '/buyer/profile', label: 'Profile & GSTIN', icon: User },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar - Mobile Toggle drawer overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 md:hidden bg-gray-600/50 backdrop-blur-sm" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar - Panel */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-secondary text-gray-300 flex flex-col transform transition-transform duration-200 ease-in-out
        md:translate-x-0 md:static md:h-screen
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        {/* Sidebar Header Brand */}
        <div className="h-16 flex items-center justify-between px-6 border-b border-gray-800 bg-secondary-dark">
          <Link to="/" className="text-lg font-extrabold text-white">
            Tech<span className="text-accent">Supply</span> <span className="text-xs text-primary-light">BUYER</span>
          </Link>
          <button className="md:hidden text-gray-400 hover:text-white" onClick={() => setSidebarOpen(false)}>
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Navigation links */}
        <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `
                  flex items-center gap-3 px-4 py-3 text-sm font-semibold rounded-md transition-colors
                  ${isActive 
                    ? 'bg-primary text-white border-l-4 border-accent' 
                    : 'hover:bg-gray-800 hover:text-white text-gray-400'}
                `}
              >
                <Icon className="h-5 w-5" />
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        {/* User profile actions summary in Footer of Sidebar */}
        <div className="p-4 border-t border-gray-800 bg-secondary-dark">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-10 w-10 bg-primary rounded-full flex items-center justify-center font-bold text-white text-sm">
              {user?.name?.slice(0, 2).toUpperCase() || 'BY'}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold text-white truncate">{user?.name}</p>
              <p className="text-[10px] text-gray-500 truncate">{user?.email}</p>
            </div>
          </div>
          <button
            onClick={() => { logout(); navigate('/login'); }}
            className="w-full flex items-center justify-center gap-2 py-2 text-xs font-bold bg-gray-800 hover:bg-red-900 hover:text-white rounded transition-colors text-gray-400 cursor-pointer"
          >
            <LogOut className="h-4 w-4" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Header navbar */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6">
          <button className="md:hidden text-gray-500 hover:text-gray-600 focus:outline-none" onClick={() => setSidebarOpen(true)}>
            <Menu className="h-6 w-6" />
          </button>
          
          <div className="ml-auto flex items-center gap-4">
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-800">
              Procurement Officer
            </span>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto p-6 md:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default BuyerLayout;
