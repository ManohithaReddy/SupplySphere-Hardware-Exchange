import React, { useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { Star, ShieldCheck, MapPin, Award, CheckCircle, Calculator, FileSpreadsheet, Heart, RefreshCcw } from 'lucide-react';
import { formatCurrency } from '../../utils/helpers';
import Button from '../../components/common/Button';

export const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('specs');
  const [calcQty, setCalcQty] = useState(10);
  const [saved, setSaved] = useState(false);
  const [compared, setCompared] = useState(false);

  // Sourcing Tier Price Ranges
  const tierPrices = [
    { range: '10 - 49 units (MOQ)', price: 48990 },
    { range: '50 - 99 units', price: 46500 },
    { range: '100+ units', price: 44000 }
  ];

  // Dynamic calculations
  let currentUnitPrice = 48990;
  if (calcQty >= 100) currentUnitPrice = 44000;
  else if (calcQty >= 50) currentUnitPrice = 46500;

  const baseSubtotal = calcQty * currentUnitPrice;
  const gstEstimate = Math.round(baseSubtotal * 0.18);
  const totalSpend = baseSubtotal + gstEstimate;

  const product = {
    id: id || 1,
    name: 'Intel Core i9-14900K Desktop Processor',
    brand: 'Intel Corporation',
    sku: 'BX8071514900K',
    hsn: '84733020',
    stockStatus: 'In Stock',
    supplier: {
      name: 'CompuParts India Pvt. Ltd.',
      location: 'Bengaluru, Karnataka',
      rating: 4.8,
      ordersCompleted: 12400,
      yearsActive: 8,
      gstin: '29AAACC1234Q1ZS'
    },
    overviewText: 'The Intel Core i9-14900K desktop processor features 24 cores (8 Performance-cores and 16 Efficient-cores) and up to 6.0 GHz max turbo frequency. Engineered for software build farms, rendering nodes, and compute-dense B2B engineering platforms.',
    specs: [
      { key: 'Total Cores', value: '24 (8 P-cores + 16 E-cores)' },
      { key: 'Total Threads', value: '32' },
      { key: 'Max Turbo Speed', value: '6.0 GHz' },
      { key: 'Cache Size', value: '36 MB Smart Cache' },
      { key: 'Max TDP Power', value: '125 Watts (253W Peak)' },
      { key: 'Socket Support', value: 'LGA1700' },
      { key: 'Memory Types', value: 'DDR5 up to 5600 MT/s, DDR4' }
    ]
  };

  const relatedProducts = [
    { id: 7, name: 'AMD Ryzen 9 7950X Desktop CPU', brand: 'AMD', moq: 10, price: 52400, categoryIcon: '⚡' },
    { id: 3, name: 'Corsair Vengeance DDR5 32GB RAM', brand: 'Corsair', moq: 25, price: 9450, categoryIcon: '🧩' },
    { id: 2, name: 'Samsung 990 PRO 2TB NVMe SSD', brand: 'Samsung', moq: 20, price: 16200, categoryIcon: '💾' }
  ];

  const handleRequestQuote = () => {
    // Navigate to RFQ create page, prefilling the product details!
    navigate(`/register?source=product&id=${product.id}&qty=${calcQty}`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 font-sans">
      {/* Breadcrumbs */}
      <div className="text-xs text-gray-400 font-medium mb-6">
        <Link to="/" className="hover:text-primary transition-colors">Home</Link> /{' '}
        <Link to="/products" className="hover:text-primary transition-colors">Products</Link> /{' '}
        <span className="text-gray-500">{product.name}</span>
      </div>

      {/* Main product overview detail pane */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12 items-start">
        
        {/* Left Col: Product Gallery Image */}
        <div className="bg-white border border-gray-200 rounded-lg p-8 flex items-center justify-center text-7xl h-80 relative shadow-sm">
          <span className="select-none">⚡</span>
          <span className="absolute top-4 left-4 bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold px-2.5 py-0.5 rounded shadow-xs uppercase">
            {product.stockStatus}
          </span>
        </div>

        {/* Center Col: Product specs, info, and quick actions */}
        <div className="space-y-6">
          <div className="space-y-2">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block">{product.brand}</span>
            <h1 className="text-2xl font-black text-gray-800 leading-snug">{product.name}</h1>
            <div className="flex items-center gap-4 text-xs font-semibold text-gray-500">
              <span>SKU: {product.sku}</span>
              <span>|</span>
              <span>HSN Code: {product.hsn}</span>
            </div>
          </div>

          {/* Sourcing pricing table */}
          <div className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm">
            <h3 className="text-sm font-bold text-gray-800 mb-3 border-b border-gray-100 pb-2 uppercase tracking-wide">
              Tier Sourcing Pricing (ex-GST)
            </h3>
            <div className="divide-y divide-gray-100">
              {tierPrices.map((tier, idx) => (
                <div key={idx} className="flex justify-between py-2 text-xs font-medium">
                  <span className="text-gray-500">{tier.range}</span>
                  <span className="font-bold text-primary">{formatCurrency(tier.price)} / unit</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick buttons */}
          <div className="flex flex-wrap gap-3">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setSaved(!saved)}
              className={saved ? 'border-red-500 text-red-500 hover:text-red-600' : ''}
            >
              <Heart className={`h-4 w-4 mr-1.5 ${saved ? 'fill-current' : ''}`} />
              {saved ? 'Saved' : 'Save Sourcing'}
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCompared(!compared)}
              className={compared ? 'border-primary text-primary' : ''}
            >
              <RefreshCcw className="h-4 w-4 mr-1.5" />
              {compared ? 'In Comparison' : 'Add to Compare'}
            </Button>
          </div>
        </div>

        {/* Right Col: Spend Calculator & Sourcing Action Widget */}
        <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm space-y-6">
          <div className="flex items-center gap-2 pb-3 border-b border-gray-100">
            <Calculator className="h-5 w-5 text-primary-light" />
            <h3 className="font-bold text-gray-800 text-sm">Spend Sourcing Calculator</h3>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">Sourcing Quantity</label>
              <input
                type="number"
                value={calcQty}
                onChange={(e) => setCalcQty(Math.max(10, parseInt(e.target.value) || 0))}
                className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                min="10"
              />
              <span className="text-[10px] text-gray-400 mt-1 block">Minimum Order Quantity (MOQ): 10 units</span>
            </div>

            <div className="bg-amber-50/50 border border-amber-200 rounded p-4 space-y-2">
              <div className="flex justify-between text-xs text-gray-600">
                <span>Contract Unit Cost:</span>
                <span className="font-bold">{formatCurrency(currentUnitPrice)}</span>
              </div>
              <div className="flex justify-between text-xs text-gray-600">
                <span>Base Subtotal:</span>
                <span className="font-bold">{formatCurrency(baseSubtotal)}</span>
              </div>
              <div className="flex justify-between text-xs text-gray-600">
                <span>HSN GST Estimate (18%):</span>
                <span className="font-bold">{formatCurrency(gstEstimate)}</span>
              </div>
              <div className="border-t border-amber-200 pt-2 flex justify-between text-sm font-black text-primary">
                <span>Est Sourcing Spend:</span>
                <span>{formatCurrency(totalSpend)}</span>
              </div>
            </div>

            <Button onClick={handleRequestQuote} className="w-full font-bold flex items-center justify-center gap-1.5 py-3">
              <FileSpreadsheet className="h-4.5 w-4.5" />
              Build Sourcing RFQ
            </Button>
          </div>
        </div>

      </div>

      {/* ── TABS SECTION ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        <div className="lg:col-span-2 space-y-6">
          <div className="border-b border-gray-200 flex overflow-x-auto">
            <button
              onClick={() => setActiveTab('overview')}
              className={`py-3 px-5 text-sm font-semibold border-b-2 transition-all cursor-pointer ${activeTab === 'overview' ? 'border-primary text-primary' : 'border-transparent text-gray-500 hover:text-gray-800'}`}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveTab('specs')}
              className={`py-3 px-5 text-sm font-semibold border-b-2 transition-all cursor-pointer ${activeTab === 'specs' ? 'border-primary text-primary' : 'border-transparent text-gray-500 hover:text-gray-800'}`}
            >
              Specifications
            </button>
            <button
              onClick={() => setActiveTab('compatibility')}
              className={`py-3 px-5 text-sm font-semibold border-b-2 transition-all cursor-pointer ${activeTab === 'compatibility' ? 'border-primary text-primary' : 'border-transparent text-gray-500 hover:text-gray-800'}`}
            >
              Compatibility
            </button>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
            {activeTab === 'overview' && (
              <div className="space-y-4">
                <h4 className="text-base font-bold text-gray-800">Product Overview</h4>
                <p className="text-sm text-gray-600 leading-relaxed font-medium">{product.overviewText}</p>
              </div>
            )}
            
            {activeTab === 'specs' && (
              <div className="space-y-4">
                <h4 className="text-base font-bold text-gray-800">Technical Data Specifications</h4>
                <div className="divide-y divide-gray-100">
                  {product.specs.map((spec) => (
                    <div key={spec.key} className="grid grid-cols-3 py-2.5 text-xs font-medium">
                      <span className="text-gray-400">{spec.key}</span>
                      <span className="col-span-2 text-gray-800 font-bold">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'compatibility' && (
              <div className="space-y-4">
                <h4 className="text-base font-bold text-gray-800">Compatibility Matrix</h4>
                <p className="text-sm text-gray-600 leading-relaxed font-medium">Requires Intel Z790 or H610 Series Chipset motherboards. Supports LGA1700 desktop socket dimensions. Standard 125W cooling profile recommended.</p>
              </div>
            )}
          </div>
        </div>

        {/* Supplier details side card */}
        <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm space-y-6">
          <h3 className="font-bold text-gray-800 text-sm border-b border-gray-100 pb-3 uppercase tracking-wide">
            Supplier Details
          </h3>
          
          <div className="space-y-4">
            <div>
              <div className="font-bold text-gray-800 text-base">{product.supplier.name}</div>
              <div className="flex items-center gap-1 text-xs text-gray-500 mt-1">
                <MapPin className="h-4 w-4 text-gray-400" />
                <span>{product.supplier.location}</span>
              </div>
            </div>

            <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 p-2 rounded">
              <ShieldCheck className="h-4.5 w-4.5 text-success" />
              <span>GST Registered: {product.supplier.gstin}</span>
            </div>

            <div className="divide-y divide-gray-100 text-xs font-medium pt-2">
              <div className="flex justify-between py-2">
                <span className="text-gray-400">Supplier Rating</span>
                <span className="flex items-center gap-0.5 font-bold text-gray-800">
                  <Star className="h-3.5 w-3.5 fill-current text-amber-400" />
                  {product.supplier.rating} / 5.0
                </span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-gray-400">Platform Orders</span>
                <span className="font-bold text-gray-800">{product.supplier.ordersCompleted}+ units</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-gray-400">Years Active</span>
                <span className="font-bold text-gray-800">{product.supplier.yearsActive} Years</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── RELATED PRODUCTS SECTION ── */}
      <section className="border-t border-gray-200 pt-12">
        <h3 className="text-lg font-bold text-gray-800 mb-6 uppercase tracking-wider">Related Sourcing Recommendations</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {relatedProducts.map((prod) => (
            <div key={prod.id} className="bg-white border border-gray-200 rounded-lg p-5 flex items-center gap-4 hover:shadow-md transition-all">
              <div className="h-16 w-16 bg-gray-50 border border-gray-100 text-3xl flex items-center justify-center rounded">
                {prod.categoryIcon}
              </div>
              <div className="min-w-0 flex-grow">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">{prod.brand}</span>
                <Link to={`/products/${prod.id}`} className="font-bold text-gray-800 hover:text-primary text-sm truncate block">
                  {prod.name}
                </Link>
                <div className="flex items-baseline justify-between mt-2">
                  <span className="text-sm font-extrabold text-primary">{formatCurrency(prod.price)}</span>
                  <span className="text-[10px] text-gray-500 font-semibold">MOQ: {prod.moq}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};

export default ProductDetails;
