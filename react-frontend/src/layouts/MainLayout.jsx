import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

export const MainLayout = () => {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {/* Top Banner Stripe */}
      <div className="bg-secondary text-gray-300 text-[11px] py-1.5 px-4 select-none">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <span>Official Sourcing Platform for Indian IT Procurement</span>
          <div className="flex gap-4">
            <span>GSTIN Input Sourcing Enablement Enabled</span>
          </div>
        </div>
      </div>

      {/* Global Header Navigation */}
      <Navbar />

      {/* Dynamic Content Outlet */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Corporate Footer */}
      <Footer />
    </div>
  );
};

export default MainLayout;
