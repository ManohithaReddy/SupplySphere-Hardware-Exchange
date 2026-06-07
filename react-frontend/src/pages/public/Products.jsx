import React, { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, ChevronDown } from 'lucide-react';
import ProductCard from '../../components/cards/ProductCard';
import Pagination from '../../components/common/Pagination';

export const Products = () => {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedBrand, setSelectedBrand] = useState('all');
  const [selectedMoq, setSelectedMoq] = useState('all');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [sortBy, setSortBy] = useState('popularity');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // Mock Products Database
  const allProducts = [
    { id: 1, name: 'Intel Core i9-14900K Desktop CPU', brand: 'Intel', category: 'cpus', supplier: 'CompuParts India Pvt. Ltd.', moq: 10, price: 48990, rating: 4.8, reviewsCount: 342, inStock: true, categoryIcon: '⚡' },
    { id: 2, name: 'Samsung 990 PRO 2TB NVMe M.2 SSD', brand: 'Samsung', category: 'storage', supplier: 'DigiLogic Distributors', moq: 20, price: 16200, rating: 4.9, reviewsCount: 567, inStock: true, categoryIcon: '💾' },
    { id: 3, name: 'Corsair Vengeance DDR5 32GB (2x16) 5600', brand: 'Corsair', category: 'ram', supplier: 'CompuParts India Pvt. Ltd.', moq: 25, price: 9450, rating: 4.7, reviewsCount: 218, inStock: true, categoryIcon: '🧩' },
    { id: 4, name: 'NVIDIA GeForce RTX 4090 24GB FE', brand: 'NVIDIA', category: 'gpus', supplier: 'Silicon Star Enterprises', moq: 5, price: 172000, rating: 4.9, reviewsCount: 189, inStock: false, categoryIcon: '🎮' },
    { id: 5, name: 'ASUS ROG Strix GeForce RTX 4080', brand: 'ASUS', category: 'gpus', supplier: 'MicroHard Technologies', moq: 10, price: 105000, rating: 4.8, reviewsCount: 153, inStock: true, categoryIcon: '🎮' },
    { id: 6, name: 'Cisco Catalyst 9300 48-Port Switch', brand: 'Cisco', category: 'networking', supplier: 'NetSwitch Solutions', moq: 2, price: 345000, rating: 4.6, reviewsCount: 94, inStock: true, categoryIcon: '🌐' },
    { id: 7, name: 'AMD Ryzen 9 7950X Desktop CPU', brand: 'AMD', category: 'cpus', supplier: 'DigiLogic Distributors', moq: 10, price: 52400, rating: 4.8, reviewsCount: 125, inStock: true, categoryIcon: '⚡' },
    { id: 8, name: 'Kingston FURY Beast 16GB DDR5', brand: 'Kingston', category: 'ram', supplier: 'Silicon Star Enterprises', moq: 50, price: 5200, rating: 4.5, reviewsCount: 112, inStock: true, categoryIcon: '🧩' },
    { id: 9, name: 'Crucial MX500 1TB SATA SSD', brand: 'Crucial', category: 'storage', supplier: 'TechWave Hardware Co.', moq: 30, price: 6800, rating: 4.7, reviewsCount: 410, inStock: true, categoryIcon: '💾' }
  ];

  // Filtering Logic
  const filteredProducts = useMemo(() => {
    return allProducts.filter((product) => {
      // Search check
      const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase()) ||
                            product.brand.toLowerCase().includes(search.toLowerCase());
      
      // Category check
      const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;

      // Brand check
      const matchesBrand = selectedBrand === 'all' || product.brand === selectedBrand;

      // MOQ check
      let matchesMoq = true;
      if (selectedMoq === 'low') matchesMoq = product.moq <= 5;
      else if (selectedMoq === 'medium') matchesMoq = product.moq > 5 && product.moq <= 20;
      else if (selectedMoq === 'high') matchesMoq = product.moq > 20;

      // Price check
      const matchesMinPrice = !minPrice || product.price >= parseFloat(minPrice);
      const matchesMaxPrice = !maxPrice || product.price <= parseFloat(maxPrice);

      return matchesSearch && matchesCategory && matchesBrand && matchesMoq && matchesMinPrice && matchesMaxPrice;
    });
  }, [search, selectedCategory, selectedBrand, selectedMoq, minPrice, maxPrice]);

  // Sorting Logic
  const sortedProducts = useMemo(() => {
    const sorted = [...filteredProducts];
    if (sortBy === 'price-low') {
      return sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      return sorted.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      return sorted.sort((a, b) => b.rating - a.rating);
    }
    return sorted; // Popularity / Default
  }, [filteredProducts, sortBy]);

  // Pagination Slice
  const totalItems = sortedProducts.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const paginatedProducts = useMemo(() => {
    const startIdx = (currentPage - 1) * itemsPerPage;
    return sortedProducts.slice(startIdx, startIdx + itemsPerPage);
  }, [sortedProducts, currentPage]);

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const categoriesFilter = [
    { value: 'all', label: 'All Categories' },
    { value: 'cpus', label: 'CPUs / Processors' },
    { value: 'ram', label: 'RAM / Memory' },
    { value: 'storage', label: 'SSD / Storage' },
    { value: 'gpus', label: 'Graphics Cards' },
    { value: 'networking', label: 'Networking Equipment' }
  ];

  const brandsFilter = ['all', 'Intel', 'AMD', 'Samsung', 'NVIDIA', 'ASUS', 'Corsair', 'Cisco'];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 font-sans">
      
      {/* Breadcrumbs */}
      <div className="text-xs text-gray-400 font-medium mb-6">
        <Link to="/" className="hover:text-primary transition-colors">Home</Link> / <span className="text-gray-500">Hardware Catalog</span>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 items-start">
        
        {/* ── LEFT SIDEBAR FILTERS ── */}
        <aside className="w-full lg:w-64 bg-white border border-gray-200 rounded-lg p-5 shrink-0 shadow-sm">
          <div className="flex justify-between items-center pb-4 mb-6 border-b border-gray-100">
            <h3 className="font-extrabold text-gray-800 text-sm flex items-center gap-1.5">
              <SlidersHorizontal className="h-4.5 w-4.5 text-primary-light" />
              Sourcing Filters
            </h3>
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSelectedBrand('all');
                setSelectedMoq('all');
                setMinPrice('');
                setMaxPrice('');
                setSearch('');
              }}
              className="text-xs text-primary font-bold hover:underline cursor-pointer"
            >
              Clear All
            </button>
          </div>

          {/* Categories Filter */}
          <div className="mb-6 space-y-2">
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Category</h4>
            {categoriesFilter.map((cat) => (
              <label key={cat.value} className="flex items-center gap-2 text-xs font-semibold text-gray-600 hover:text-gray-900 cursor-pointer">
                <input
                  type="radio"
                  name="category"
                  checked={selectedCategory === cat.value}
                  onChange={() => { setSelectedCategory(cat.value); setCurrentPage(1); }}
                  className="accent-primary"
                />
                <span>{cat.label}</span>
              </label>
            ))}
          </div>

          {/* Brand Filter */}
          <div className="mb-6">
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Brand</h4>
            <select
              value={selectedBrand}
              onChange={(e) => { setSelectedBrand(e.target.value); setCurrentPage(1); }}
              className="w-full px-2.5 py-1.5 text-xs font-semibold border border-gray-300 rounded bg-white focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
            >
              {brandsFilter.map((brand) => (
                <option key={brand} value={brand}>
                  {brand === 'all' ? 'All Brands' : brand}
                </option>
              ))}
            </select>
          </div>

          {/* Price Range Filter */}
          <div className="mb-6 space-y-2">
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Price Range (INR)</h4>
            <div className="grid grid-cols-2 gap-2 items-center">
              <input
                type="number"
                placeholder="Min"
                value={minPrice}
                onChange={(e) => { setMinPrice(e.target.value); setCurrentPage(1); }}
                className="w-full px-2.5 py-1.5 border border-gray-300 rounded text-xs focus:outline-none focus:ring-1 focus:ring-primary"
              />
              <input
                type="number"
                placeholder="Max"
                value={maxPrice}
                onChange={(e) => { setMaxPrice(e.target.value); setCurrentPage(1); }}
                className="w-full px-2.5 py-1.5 border border-gray-300 rounded text-xs focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
          </div>

          {/* MOQ limits */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Bulk MOQ Limits</h4>
            <label className="flex items-center gap-2 text-xs font-semibold text-gray-600 hover:text-gray-900 cursor-pointer">
              <input
                type="radio"
                name="moq"
                checked={selectedMoq === 'all'}
                onChange={() => { setSelectedMoq('all'); setCurrentPage(1); }}
                className="accent-primary"
              />
              <span>No Limit</span>
            </label>
            <label className="flex items-center gap-2 text-xs font-semibold text-gray-600 hover:text-gray-900 cursor-pointer">
              <input
                type="radio"
                name="moq"
                checked={selectedMoq === 'low'}
                onChange={() => { setSelectedMoq('low'); setCurrentPage(1); }}
                className="accent-primary"
              />
              <span>MOQ &le; 5 units</span>
            </label>
            <label className="flex items-center gap-2 text-xs font-semibold text-gray-600 hover:text-gray-900 cursor-pointer">
              <input
                type="radio"
                name="moq"
                checked={selectedMoq === 'medium'}
                onChange={() => { setSelectedMoq('medium'); setCurrentPage(1); }}
                className="accent-primary"
              />
              <span>MOQ 6 - 20 units</span>
            </label>
            <label className="flex items-center gap-2 text-xs font-semibold text-gray-600 hover:text-gray-900 cursor-pointer">
              <input
                type="radio"
                name="moq"
                checked={selectedMoq === 'high'}
                onChange={() => { setSelectedMoq('high'); setCurrentPage(1); }}
                className="accent-primary"
              />
              <span>MOQ &gt; 20 units</span>
            </label>
          </div>
        </aside>

        {/* ── MAIN AREA: RESULTS ── */}
        <main className="flex-1 w-full">
          {/* Sorter & Search row */}
          <div className="bg-white border border-gray-200 rounded-lg p-4 mb-6 shadow-sm flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-xs font-semibold text-gray-500">
              <span className="text-sm font-black text-gray-800">{totalItems}</span> matching hardware products
            </div>
            
            <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
              {/* Inline Search */}
              <div className="relative w-full sm:w-64">
                <input
                  type="text"
                  placeholder="Keyword search..."
                  value={search}
                  onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
                  className="w-full pl-9 pr-3 py-1.5 border border-gray-300 rounded text-xs focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary bg-gray-50 focus:bg-white"
                />
                <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-gray-400" />
              </div>

              {/* Sorting options */}
              <div className="flex items-center gap-1.5 shrink-0 w-full sm:w-auto">
                <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">Sort:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-2.5 py-1.5 border border-gray-300 rounded text-xs font-semibold bg-white focus:outline-none focus:ring-1 focus:ring-primary"
                >
                  <option value="popularity">Popularity</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Rating Score</option>
                </select>
              </div>
            </div>
          </div>

          {/* Catalog Grid */}
          {paginatedProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {paginatedProducts.map((prod) => (
                <ProductCard key={prod.id} product={prod} />
              ))}
            </div>
          ) : (
            <div className="bg-white border border-gray-200 rounded-lg p-12 text-center text-gray-400 font-medium shadow-sm">
              No products match active sourcing filters. Try broadening your criteria.
            </div>
          )}

          {/* Pagination */}
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            totalItems={totalItems}
            itemsPerPage={itemsPerPage}
            onPageChange={handlePageChange}
            className="mt-8"
          />
        </main>

      </div>
    </div>
  );
};

export default Products;
