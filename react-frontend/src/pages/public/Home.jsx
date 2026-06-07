import React from 'react';
import { Link } from 'react-router-dom';
import { Search, ChevronRight, Cpu, HardDrive, ShieldCheck, Star, HelpCircle, Layers, ArrowRight } from 'lucide-react';
import ProductCard from '../../components/cards/ProductCard';
import SupplierCard from '../../components/cards/SupplierCard';

export const Home = () => {
  const categories = [
    { name: 'CPUs / Processors', id: 'cpus', icon: Cpu, count: '2,340 items' },
    { name: 'RAM / Memory', id: 'ram', icon: Layers, count: '1,890 items' },
    { name: 'SSD / Storage', id: 'storage', icon: HardDrive, count: '3,120 items' },
    { name: 'Graphics Cards', id: 'gpus', icon: Cpu, count: '1,560 items' },
    { name: 'Motherboards', id: 'motherboards', icon: Layers, count: '2,100 items' },
    { name: 'Networking Switches', id: 'networking', icon: HelpCircle, count: '1,740 items' }
  ];

  const featuredProducts = [
    { id: 1, name: 'Intel Core i9-14900K Desktop CPU', brand: 'Intel Corp.', supplier: 'CompuParts India Pvt. Ltd.', moq: 10, price: 48990, rating: 4.8, reviewsCount: 342, inStock: true, categoryIcon: '⚡' },
    { id: 2, name: 'Samsung 990 PRO 2TB NVMe M.2 SSD', brand: 'Samsung Electronics', supplier: 'DigiLogic Distributors', moq: 20, price: 16200, rating: 4.9, reviewsCount: 567, inStock: true, categoryIcon: '💾' },
    { id: 3, name: 'Corsair Vengeance DDR5 32GB (2x16) 5600', brand: 'Corsair', supplier: 'CompuParts India Pvt. Ltd.', moq: 25, price: 9450, rating: 4.7, reviewsCount: 218, inStock: true, categoryIcon: '🧩' },
    { id: 4, name: 'NVIDIA GeForce RTX 4090 24GB FE', brand: 'NVIDIA', supplier: 'Silicon Star Enterprises', moq: 5, price: 172000, rating: 4.9, reviewsCount: 189, inStock: false, categoryIcon: '🎮' }
  ];

  const topSuppliers = [
    { id: 1, name: 'CompuParts India Pvt. Ltd.', location: 'Bengaluru, Karnataka', rating: 4.8, ordersCompleted: 12400, yearsActive: 8, avatarText: 'CP' },
    { id: 2, name: 'MicroHard Technologies', location: 'Mumbai, Maharashtra', rating: 4.7, ordersCompleted: 9800, yearsActive: 12, avatarText: 'MH' },
    { id: 3, name: 'NetSwitch Solutions', location: 'Hyderabad, Telangana', rating: 4.9, ordersCompleted: 7200, yearsActive: 6, avatarText: 'NS' }
  ];

  return (
    <div className="bg-slate-50 font-sans min-h-screen">
      
      {/* ── HERO SECTION ── */}
      <section className="bg-gradient-to-r from-primary to-[#0A2540] text-white py-16 px-4 md:py-24 relative overflow-hidden">
        {/* SVG background grids mockup */}
        <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]"></div>
        
        <div className="max-w-7xl mx-auto text-center relative z-10 space-y-6">
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight max-w-4xl mx-auto leading-tight">
            Source Computer Hardware in Bulk from Verified Suppliers
          </h1>
          <p className="text-gray-300 text-base md:text-xl max-w-2xl mx-auto">
            Connect with trusted manufacturers, importers, and authorized national distributors for enterprise CPUs, server RAM, storage, and switches.
          </p>

          {/* Sourcing Search Container */}
          <div className="max-w-2xl mx-auto bg-white rounded-md p-2 flex flex-col sm:flex-row gap-2 shadow-lg border border-white/10">
            <div className="flex-grow relative flex items-center">
              <Search className="absolute left-3 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Enter CPU part number, SSD type, brand name, or supplier..."
                className="w-full pl-10 pr-3 py-3 text-gray-800 focus:outline-none text-sm placeholder-gray-400"
              />
            </div>
            <Link
              to="/products"
              className="bg-accent hover:bg-accent-dark text-secondary font-extrabold text-sm px-8 py-3 rounded flex items-center justify-center gap-1.5 transition-all shadow-md select-none shrink-0"
            >
              Search Sourcing <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Quick links */}
          <div className="flex flex-wrap justify-center gap-2 pt-2 text-xs text-gray-300">
            <span className="font-bold text-gray-400 uppercase tracking-wider self-center">Hot Keywords:</span>
            <Link to="/products?search=i9" className="bg-white/10 hover:bg-white/20 px-3 py-1 rounded transition-colors">Core i9 Bulk</Link>
            <Link to="/products?search=DDR5" className="bg-white/10 hover:bg-white/20 px-3 py-1 rounded transition-colors">DDR5 RAM</Link>
            <Link to="/products?category=storage" className="bg-white/10 hover:bg-white/20 px-3 py-1 rounded transition-colors">Enterprise SSD</Link>
            <Link to="/products?search=rtx" className="bg-white/10 hover:bg-white/20 px-3 py-1 rounded transition-colors">RTX 4090 FCA</Link>
          </div>
        </div>
      </section>

      {/* ── TRUST BAR ── */}
      <section className="bg-white border-b border-gray-200 py-6 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-2xl font-black text-primary">2,400+</div>
            <div className="text-xs text-gray-500 font-semibold uppercase tracking-wider mt-1">Verified Suppliers</div>
          </div>
          <div>
            <div className="text-2xl font-black text-primary">18,500+</div>
            <div className="text-xs text-gray-500 font-semibold uppercase tracking-wider mt-1">Products Listed</div>
          </div>
          <div>
            <div className="text-2xl font-black text-primary">54,000+</div>
            <div className="text-xs text-gray-500 font-semibold uppercase tracking-wider mt-1">RFQs Processed</div>
          </div>
          <div>
            <div className="text-2xl font-black text-primary">₹2.84 Crores</div>
            <div className="text-xs text-gray-500 font-semibold uppercase tracking-wider mt-1">Platform Volume</div>
          </div>
        </div>
      </section>

      {/* ── CATEGORIES GRID ── */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-gray-800">Browse by Sourcing Category</h2>
            <p className="text-xs text-gray-500 mt-1.5 font-medium">Find wholesale components across key computer hardware divisions.</p>
          </div>
          <Link to="/products" className="text-xs font-bold text-primary hover:underline flex items-center gap-1">
            All Categories <ChevronRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <Link
                key={cat.id}
                to={`/products?category=${cat.id}`}
                className="bg-white border border-gray-200 hover:border-primary hover:shadow-md rounded-lg p-6 text-center transition-all group"
              >
                <div className="h-12 w-12 bg-blue-50 group-hover:bg-primary group-hover:text-white text-primary rounded-lg flex items-center justify-center mx-auto mb-4 transition-all">
                  <Icon className="h-6 w-6" />
                </div>
                <h4 className="text-sm font-bold text-gray-800 leading-snug group-hover:text-primary transition-colors">
                  {cat.name}
                </h4>
                <span className="text-[10px] text-gray-400 mt-1 block font-medium">
                  {cat.count}
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ── FEATURED ORIGINAL HARDWARE ── */}
      <section className="bg-white border-t border-b border-gray-200 py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-gray-800">Popular Sourcing Products</h2>
              <p className="text-xs text-gray-500 mt-1.5 font-medium">Top requested original components with bulk-tiered contract prices.</p>
            </div>
            <Link to="/products" className="text-xs font-bold text-primary hover:underline flex items-center gap-1">
              Browse All <ChevronRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {featuredProducts.map((prod) => (
              <ProductCard key={prod.id} product={prod} />
            ))}
          </div>
        </div>
      </section>

      {/* ── TOP SUPPLIERS SECTION ── */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-gray-800">Top Verified Sourcing Suppliers</h2>
            <p className="text-xs text-gray-500 mt-1.5 font-medium">Importers and authorized partners with solid credit history &amp; GST compliance.</p>
          </div>
          <Link to="/suppliers" className="text-xs font-bold text-primary hover:underline flex items-center gap-1">
            View Supplier Directory <ChevronRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {topSuppliers.map((supplier) => (
            <SupplierCard key={supplier.id} supplier={supplier} />
          ))}
        </div>
      </section>

      {/* ── HOW PROCUREMENT WORKS ── */}
      <section className="bg-secondary text-gray-300 py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
            <h2 className="text-2xl font-black text-white">How TechSupply Hub Procurement Works</h2>
            <p className="text-sm text-gray-400">Streamlining bulk computer hardware acquisitions in 4 steps.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center relative">
            <div className="space-y-3">
              <div className="h-12 w-12 rounded-full bg-primary text-white flex items-center justify-center font-bold text-lg mx-auto shadow-sm">1</div>
              <h4 className="text-base font-bold text-white">Search Inventory</h4>
              <p className="text-xs text-gray-400 leading-relaxed">Browse original specifications and tier pricing sheets across verified vendors.</p>
            </div>
            <div className="space-y-3">
              <div className="h-12 w-12 rounded-full bg-primary text-white flex items-center justify-center font-bold text-lg mx-auto shadow-sm">2</div>
              <h4 className="text-base font-bold text-white">Build detailed RFQ</h4>
              <p className="text-xs text-gray-400 leading-relaxed">Submit target quantities, target unit cost (ex-GST), delivery margins, and payment conditions.</p>
            </div>
            <div className="space-y-3">
              <div className="h-12 w-12 rounded-full bg-primary text-white flex items-center justify-center font-bold text-lg mx-auto shadow-sm">3</div>
              <h4 className="text-base font-bold text-white">Compare Bids</h4>
              <p className="text-xs text-gray-400 leading-relaxed">Review side-by-side quotations detailing FOB rules, GST subtotals, and transit turnarounds.</p>
            </div>
            <div className="space-y-3">
              <div className="h-12 w-12 rounded-full bg-primary text-white flex items-center justify-center font-bold text-lg mx-auto shadow-sm">4</div>
              <h4 className="text-base font-bold text-white">Place Orders</h4>
              <p className="text-xs text-gray-400 leading-relaxed">Accept the best quotation. System auto-creates orders, triggers delivery, and processes GSTIN invoices.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <h2 className="text-xl md:text-2xl font-bold text-gray-800">Procurement Officer Testimonials</h2>
          <p className="text-xs text-gray-500 font-medium">Real outcomes from Indian corporate IT teams and university system integrators.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 border border-gray-200 rounded-lg shadow-xs space-y-4">
            <p className="text-xs leading-relaxed text-gray-600 italic">
              "We procure 500+ desktops and CPUs every year for our campuses. TechSupply Hub helped us consolidate suppliers and negotiate better pricing. The invoice and GST handling is flawless."
            </p>
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 bg-primary text-white font-bold rounded-full flex items-center justify-center text-xs">SM</div>
              <div>
                <div className="text-xs font-bold text-gray-800">Dr. Suresh Menon</div>
                <div className="text-[10px] text-gray-500 font-semibold">CTO, VIT University</div>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 border border-gray-200 rounded-lg shadow-xs space-y-4">
            <p className="text-xs leading-relaxed text-gray-600 italic">
              "TechSupply Hub streamlined our IT procurement. We reduced vendor onboarding from 3 weeks to 2 days. The quotation comparison feature alone saved us ₹4.2 lakhs last quarter."
            </p>
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 bg-primary text-white font-bold rounded-full flex items-center justify-center text-xs">RK</div>
              <div>
                <div className="text-xs font-bold text-gray-800">Rajesh Kumar</div>
                <div className="text-[10px] text-gray-500 font-semibold">IT Procurement Head, Infosys BPO</div>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 border border-gray-200 rounded-lg shadow-xs space-y-4">
            <p className="text-xs leading-relaxed text-gray-600 italic">
              "As an authorized graphics card distributor, the platform gives us direct access to corporate buyers. Our order volume increased 3x within the first 6 months."
            </p>
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 bg-success text-white font-bold rounded-full flex items-center justify-center text-xs">PA</div>
              <div>
                <div className="text-xs font-bold text-gray-800">Priya Agarwal</div>
                <div className="text-[10px] text-gray-500 font-semibold">Director, CompuParts India Pvt. Ltd.</div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
