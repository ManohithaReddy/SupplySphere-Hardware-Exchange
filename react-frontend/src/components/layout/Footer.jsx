import React from 'react';
import { Link } from 'react-router-dom';

export const Footer = () => {
  return (
    <footer className="bg-secondary text-gray-400 font-sans border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Column 1: Branding & Intro */}
          <div className="space-y-4">
            <div className="text-xl font-extrabold text-white">
              Tech<span className="text-accent">Supply</span> Hub
            </div>
            <p className="text-xs leading-relaxed text-gray-500">
              India's premier B2B marketplace for computer hardware procurement. Connecting educational institutions, corporate IT buyers, and system integrators with top verified manufacturers and distributors since 2019.
            </p>
          </div>

          {/* Column 2: Sourcing Categories */}
          <div>
            <h4 className="text-sm font-bold text-gray-200 uppercase tracking-wider mb-4">Hardware Sourcing</h4>
            <ul className="space-y-2 text-xs">
              <li><Link to="/products?category=cpus" className="hover:text-white transition-colors">CPUs &amp; Processors</Link></li>
              <li><Link to="/products?category=ram" className="hover:text-white transition-colors">RAM / Memory Modules</Link></li>
              <li><Link to="/products?category=storage" className="hover:text-white transition-colors">SSD &amp; Enterprise Storage</Link></li>
              <li><Link to="/products?category=gpus" className="hover:text-white transition-colors">Graphics Cards</Link></li>
              <li><Link to="/products?category=networking" className="hover:text-white transition-colors">Networking switches &amp; Routers</Link></li>
            </ul>
          </div>

          {/* Column 3: Platform Resources */}
          <div>
            <h4 className="text-sm font-bold text-gray-200 uppercase tracking-wider mb-4">Resources</h4>
            <ul className="space-y-2 text-xs">
              <li><Link to="/register" className="hover:text-white transition-colors">Supplier Registration</Link></li>
              <li><a href="#" className="hover:text-white transition-colors">How Sourcing Works</a></li>
              <li><a href="#" className="hover:text-white transition-colors">RFQ Bidding Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Help &amp; Dispute Center</a></li>
              <li><a href="#" className="hover:text-white transition-colors">API documentation</a></li>
            </ul>
          </div>

          {/* Column 4: Sourcing Contact details */}
          <div>
            <h4 className="text-sm font-bold text-gray-200 uppercase tracking-wider mb-4">Corporate Office</h4>
            <p className="text-xs text-gray-500 leading-relaxed mb-3">
              TechSupply Hub Private Limited,<br />
              BKC Business District, Bandra East,<br />
              Mumbai, Maharashtra - 400051
            </p>
            <p className="text-xs text-gray-300">
              <strong>Toll-Free:</strong> 1800-123-456<br />
              <strong>GSTIN:</strong> 27AABCT1234F1Z5<br />
              <strong>CIN:</strong> U72200MH2019PTC123456
            </p>
          </div>

        </div>

        {/* Footer Bottom copyright bar */}
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-600 gap-4">
          <p>© 2026 TechSupply Hub. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-gray-400">Terms of Use</a>
            <a href="#" className="hover:text-gray-400">Privacy Policy</a>
            <a href="#" className="hover:text-gray-400">GST Compliance Policy</a>
            <a href="#" className="hover:text-gray-400">Anti-Fraud Sourcing Rules</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
