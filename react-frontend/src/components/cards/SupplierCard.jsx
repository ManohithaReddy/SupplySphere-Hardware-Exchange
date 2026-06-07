import React from 'react';
import { Link } from 'react-router-dom';
import { Star, MapPin, Award, ShieldCheck } from 'lucide-react';

export const SupplierCard = ({ supplier }) => {
  const {
    id = 1,
    name = 'CompuParts India Pvt. Ltd.',
    location = 'Bengaluru, Karnataka',
    rating = 4.8,
    ordersCompleted = 12400,
    yearsActive = 8,
    avatarText = 'CP',
    isVerified = true,
  } = supplier;

  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-all duration-200 p-6 font-sans flex flex-col justify-between h-full">
      <div>
        {/* Header avatar / details */}
        <div className="flex items-start gap-4 mb-4">
          <div className="h-14 w-14 rounded-md border border-gray-200 bg-gray-50 flex items-center justify-center font-bold text-primary text-xl flex-shrink-0">
            {avatarText}
          </div>
          <div className="min-w-0">
            <h3 className="font-bold text-gray-800 leading-snug hover:text-primary truncate">
              {name}
            </h3>
            <div className="flex items-center gap-1 text-xs text-gray-500 mt-1">
              <MapPin className="h-3.5 w-3.5 flex-shrink-0 text-gray-400" />
              <span className="truncate">{location}</span>
            </div>
          </div>
        </div>

        {/* Verification & Meta indicators */}
        <div className="flex items-center gap-3 mb-6 bg-gray-50 p-2 rounded border border-gray-100">
          <div className="flex items-center gap-1 text-xs font-semibold text-emerald-800">
            <ShieldCheck className="h-4.5 w-4.5 text-success" />
            <span>Verified Vendor</span>
          </div>
          <span className="text-gray-300">|</span>
          <div className="flex items-center gap-1 text-xs font-semibold text-gray-700">
            <Award className="h-4.5 w-4.5 text-primary-light" />
            <span>{yearsActive} yrs active</span>
          </div>
        </div>

        {/* Sourcing Stats */}
        <div className="grid grid-cols-2 gap-4 border-t border-b border-gray-100 py-3 mb-6">
          <div>
            <div className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Rating Score</div>
            <div className="flex items-center gap-1 text-sm font-bold text-gray-800 mt-0.5">
              <Star className="h-4 w-4 fill-current text-amber-400" />
              <span>{rating} / 5.0</span>
            </div>
          </div>
          <div>
            <div className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Orders Completed</div>
            <div className="text-sm font-bold text-gray-800 mt-0.5">
              {Number(ordersCompleted).toLocaleString('en-IN')} units
            </div>
          </div>
        </div>
      </div>

      {/* Action CTA */}
      <Link
        to={`/register?source=supplier&id=${id}`}
        className="w-full text-center py-2.5 bg-primary hover:bg-primary-dark text-white rounded font-bold text-sm transition-colors block shadow-sm"
      >
        Create RFQ for Supplier
      </Link>
    </div>
  );
};

export default SupplierCard;
