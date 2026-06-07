export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api';

export const ROLES = {
  BUYER: 'BUYER',
  SUPPLIER: 'SUPPLIER',
  ADMIN: 'ADMIN',
};

export const ORDER_STATUS = {
  PENDING: 'PENDING',
  CONFIRMED: 'CONFIRMED',
  PACKED: 'PACKED',
  SHIPPED: 'SHIPPED',
  DELIVERED: 'DELIVERED',
  CANCELLED: 'CANCELLED',
};

export const RFQ_STATUS = {
  UNDER_REVIEW: 'UNDER_REVIEW',
  QUOTED: 'QUOTED',
  CLOSED: 'CLOSED',
  CANCELLED: 'CANCELLED',
};

export const PAYMENT_TERMS = [
  { value: 'net15', label: 'Net 15 Days' },
  { value: 'net30', label: 'Net 30 Days' },
  { value: 'net45', label: 'Net 45 Days' },
  { value: 'lc', label: 'Letter of Credit (LC)' },
  { value: 'advance', label: '100% Advance' }
];

export const FOB_TERMS = [
  { value: 'ddp', label: 'Delivered Duty Paid (DDP)' },
  { value: 'exw', label: 'Ex-Works (EXW)' },
  { value: 'fca', label: 'Free Carrier (FCA)' },
  { value: 'fob', label: 'Free On Board (FOB)' }
];
