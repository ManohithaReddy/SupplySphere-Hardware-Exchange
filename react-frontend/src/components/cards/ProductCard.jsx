import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ShieldCheck } from 'lucide-react';
import { formatCurrency } from '../../utils/helpers';

export const ProductCard = ({ product }) => {
  const {
    id = 1,
    name = 'Intel Core i9-14900K Desktop Processor',
    brand = 'Intel Corp.',
    supplier = 'CompuParts India Pvt. Ltd.',
    moq = 10,
    price = 48990,
    rating = 4.8,
    reviewsCount = 342,
    inStock = true,
    categoryIcon = '⚡'
  } = product;

  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 flex flex-col h-full font-sans overflow-hidden">
      
      {/* Product Image mockup */}
      <div className="h-44 bg-gray-50 flex items-center justify-center text-4xl border-b border-gray-100 relative">
        <span className="select-none">{categoryIcon}</span>
        
        {/* Availability Badge */}
        <span className={`absolute top-3 left-3 text-[10px] font-extrabold uppercase px-2 py-0.5 rounded shadow-sm border
          ${inStock 
            ? 'bg-emerald-50 text-emerald-800 border-emerald-200' 
            : 'bg-amber-50 text-amber-800 border-amber-200'}
        `}>
          {inStock ? 'In Stock' : 'Low Stock'}
        </span>
      </div>

      {/* Product Body */}
      <div className="p-4 flex-grow flex flex-col">
        {/* Brand */}
        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-1">
          {brand}
        </span>
        
        {/* Title */}
        <Link to={`/products/${id}`} className="text-sm font-bold text-gray-800 hover:text-primary leading-tight mb-2 line-clamp-2 h-10 block">
          {name}
        </Link>

        {/* Supplier Info */}
        <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-3 bg-gray-50 p-1.5 rounded border border-gray-100">
          <ShieldCheck className="h-4.5 w-4.5 text-primary-light flex-shrink-0" />
          <span className="truncate font-semibold text-gray-600">{supplier}</span>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-4">
          <div className="flex text-amber-400">
            <Star className="h-3.5 w-3.5 fill-current" />
          </div>
          <span className="text-xs font-bold text-gray-800">{rating}</span>
          <span className="text-[10px] text-gray-400 font-medium">({reviewsCount} reviews)</span>
        </div>

        {/* Price & MOQ */}
        <div className="mt-auto pt-3 border-t border-gray-100 flex items-baseline justify-between">
          <div>
            <div className="text-xs text-gray-400 font-medium">Bulk Price Range</div>
            <div className="text-base font-extrabold text-primary">{formatCurrency(price)}</div>
          </div>
          <div className="text-right">
            <div className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">MOQ Limit</div>
            <div className="text-xs font-bold text-gray-700">{moq} Units</div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="p-3 bg-gray-50 border-t border-gray-100 grid grid-cols-2 gap-2">
        <Link
          to={`/products/${id}`}
          className="text-center py-2 border border-gray-300 hover:border-primary hover:text-primary transition-all text-xs font-semibold text-gray-700 rounded bg-white"
        >
          Details
        </Link>
        <Link
          to={`/register?source=product&id=${id}`}
          className="text-center py-2 bg-primary hover:bg-primary-dark text-white transition-all text-xs font-bold rounded shadow-sm"
        >
          Get Quote
        </Link>
      </div>

    </div>
  );
};

export default ProductCard;
