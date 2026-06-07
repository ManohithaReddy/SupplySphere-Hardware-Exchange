import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Layers, ShieldCheck, ArrowRight } from 'lucide-react';
import { formatCurrency, formatDate } from '../../utils/helpers';
import Badge from '../common/Badge';

export const RFQCard = ({ rfq }) => {
  const {
    id = 'RFQ-2026-004',
    productName = 'Intel Core i9-14900K Desktop CPU',
    quantity = '100 units',
    createdDate = '2026-06-05',
    quotationsCount = 6,
    targetPrice = 44000,
    status = 'UNDER_REVIEW',
  } = rfq;

  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6 font-sans hover:shadow-md transition-all duration-200 flex flex-col justify-between h-full">
      <div>
        {/* Header reference */}
        <div className="flex justify-between items-start mb-4 gap-2">
          <div>
            <span className="text-[10px] font-bold text-primary px-2 py-0.5 bg-blue-50 border border-blue-100 rounded">
              {id}
            </span>
            <div className="flex items-center gap-1 text-[10px] text-gray-400 mt-2 font-medium">
              <Calendar className="h-3 w-3" />
              <span>Created {formatDate(createdDate)}</span>
            </div>
          </div>
          <Badge status={status} />
        </div>

        {/* Product Title */}
        <h4 className="font-bold text-gray-800 text-sm leading-snug mb-3">
          {productName}
        </h4>

        {/* Specs summary */}
        <div className="grid grid-cols-2 gap-4 bg-gray-50 p-3 rounded border border-gray-100 mb-4">
          <div>
            <span className="text-[9px] text-gray-400 font-bold uppercase tracking-wider block">Volume Required</span>
            <span className="text-xs font-bold text-gray-700">{quantity}</span>
          </div>
          <div>
            <span className="text-[9px] text-gray-400 font-bold uppercase tracking-wider block">Target Unit Cost</span>
            <span className="text-xs font-bold text-gray-700">{formatCurrency(targetPrice)}</span>
          </div>
        </div>
      </div>

      {/* Quote summary link */}
      <div className="pt-4 border-t border-gray-100 flex items-center justify-between mt-2">
        <span className="text-xs font-semibold text-primary">
          {quotationsCount} vendor bids submitted
        </span>
        <Link
          to={`/buyer/rfqs/${id}`}
          className="inline-flex items-center gap-1 text-xs font-bold text-gray-600 hover:text-primary transition-colors cursor-pointer"
        >
          View Quotes <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
};

export default RFQCard;
