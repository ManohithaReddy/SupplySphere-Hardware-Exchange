import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Menu, X, ChevronDown, User, LogOut, FileText, ShoppingCart } from 'lucide-react';
import useAuth from '../../hooks/useAuth';

export const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const navigate = useNavigate();

  const categories = [
    { name: 'CPUs / Processors', id: 'cpus' },
    { name: 'RAM / Memory', id: 'ram' },
    { name: 'SSDs & Storage', id: 'storage' },
    { name: 'Graphics Cards', id: 'gpus' },
    { name: 'Motherboards', id: 'motherboards' },
    { name: 'Networking Equipment', id: 'networking' }
  ];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 font-sans shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center gap-4">
          
          {/* Brand Logo */}
          <div className="flex items-center flex-shrink-0">
            <Link to="/" className="text-xl font-extrabold text-primary flex items-center gap-1.5 tracking-tight">
              Tech<span className="text-accent">Supply</span> Hub
            </Link>
          </div>

          {/* Categories Dropdown & Main Nav Links */}
          <div className="hidden lg:flex items-center gap-6">
            <div className="relative">
              <button
                onClick={() => setCategoriesOpen(!categoriesOpen)}
                className="flex items-center gap-1.5 text-sm font-semibold text-gray-700 hover:text-primary transition-colors cursor-pointer"
              >
                Categories <ChevronDown className={`h-4 w-4 transition-transform ${categoriesOpen ? 'rotate-180' : ''}`} />
              </button>

              {categoriesOpen && (
                <div className="absolute left-0 mt-2 w-48 bg-white border border-gray-200 rounded-md shadow-lg py-1 z-50">
                  {categories.map((cat) => (
                    <Link
                      key={cat.id}
                      to={`/products?category=${cat.id}`}
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-primary transition-colors"
                      onClick={() => setCategoriesOpen(false)}
                    >
                      {cat.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
            <Link to="/products" className="text-sm font-semibold text-gray-700 hover:text-primary transition-colors">Products</Link>
            <Link to="/suppliers" className="text-sm font-semibold text-gray-700 hover:text-primary transition-colors">Suppliers</Link>
          </div>

          {/* Sourcing Search Bar */}
          <div className="hidden md:flex flex-grow max-w-lg">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search computer hardware, SKU parts, suppliers..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md bg-gray-50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary text-sm transition-all"
              />
              <Search className="absolute left-3 top-2.5 h-4.5 w-4.5 text-gray-400" />
            </div>
          </div>

          {/* Action buttons / Auth status */}
          <div className="hidden md:flex items-center gap-4">
            {isAuthenticated ? (
              <div className="flex items-center gap-4">
                <Link
                  to={`/${user.role.toLowerCase()}/dashboard`}
                  className="text-xs font-semibold px-3 py-1.5 rounded bg-blue-50 text-primary border border-blue-200 hover:bg-blue-100 transition-all"
                >
                  {user.role} Dashboard
                </Link>
                
                <button
                  onClick={handleLogout}
                  className="text-gray-500 hover:text-red-600 p-1 rounded-md transition-colors cursor-pointer"
                  title="Logout"
                >
                  <LogOut className="h-5 w-5" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link to="/login" className="text-sm font-semibold text-gray-600 hover:text-primary transition-colors">
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="bg-accent hover:bg-accent-dark text-secondary px-4 py-2 rounded font-bold text-sm shadow-sm transition-all"
                >
                  Join Sourcing
                </Link>
              </div>
            )}
          </div>

          {/* Mobile hamburger menu toggle */}
          <div className="lg:hidden flex items-center ml-auto">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-gray-500 hover:text-gray-600 focus:outline-none p-1"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Panel */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-gray-200 bg-white px-4 pt-2 pb-4 space-y-2 shadow-inner">
          <div className="pb-3 border-b border-gray-100">
            <input
              type="text"
              placeholder="Search components..."
              className="w-full pl-3 pr-3 py-2 border border-gray-300 rounded bg-gray-50 text-sm focus:outline-none focus:bg-white"
            />
          </div>
          
          <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-3 pt-2">Navigation</div>
          <Link
            to="/products"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 text-base font-semibold text-gray-700 hover:bg-gray-50 rounded-md"
          >
            Products
          </Link>
          <Link
            to="/suppliers"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 text-base font-semibold text-gray-700 hover:bg-gray-50 rounded-md"
          >
            Suppliers
          </Link>

          <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-3 pt-2">Categories</div>
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/products?category=${cat.id}`}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-6 py-1.5 text-sm font-medium text-gray-600 hover:bg-gray-50 rounded-md"
            >
              {cat.name}
            </Link>
          ))}

          <div className="border-t border-gray-100 pt-3">
            {isAuthenticated ? (
              <div className="space-y-2">
                <Link
                  to={`/${user.role.toLowerCase()}/dashboard`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 text-center text-base font-semibold bg-primary text-white rounded-md"
                >
                  Go to {user.role} Dashboard
                </Link>
                <button
                  onClick={() => { setMobileMenuOpen(false); handleLogout(); }}
                  className="w-full text-center block px-3 py-2 text-base font-semibold text-red-600 hover:bg-gray-50 rounded-md cursor-pointer"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-center py-2 border border-gray-300 rounded text-sm font-semibold text-gray-700"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-center py-2 bg-accent text-secondary rounded text-sm font-bold"
                >
                  Join Free
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
