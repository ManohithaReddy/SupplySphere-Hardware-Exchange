import React from 'react';

export const Badge = ({ status, className = '' }) => {
  const getBadgeStyles = (val) => {
    const statusUpper = String(val).toUpperCase();
    
    switch (statusUpper) {
      // Order & RFQ Pending/Review
      case 'PENDING':
      case 'UNDER_REVIEW':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      
      // Order Confirmed / Sourcing Active
      case 'CONFIRMED':
      case 'QUOTED':
      case 'OPEN':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      
      // Order Packed
      case 'PACKED':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      
      // Order Shipped
      case 'SHIPPED':
        return 'bg-indigo-100 text-indigo-800 border-indigo-200';
      
      // Delivered / Success
      case 'DELIVERED':
      case 'ACCEPTED':
      case 'SUCCESS':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      
      // Cancelled / Danger
      case 'CANCELLED':
      case 'REJECTED':
      case 'DANGER':
      case 'FAILED':
        return 'bg-red-100 text-red-800 border-red-200';
      
      // Closed / Gray
      case 'CLOSED':
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold border ${getBadgeStyles(status)} ${className}`}>
      {status}
    </span>
  );
};

export default Badge;
