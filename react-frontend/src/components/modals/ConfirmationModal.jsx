import React from 'react';
import { AlertCircle, X } from 'lucide-react';
import Button from '../common/Button';

export const ConfirmationModal = ({
  isOpen,
  title = 'Confirm Sourcing Action',
  message,
  onConfirm,
  onCancel,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  variant = 'primary', // 'primary', 'danger', 'success'
}) => {
  if (!isOpen) return null;

  const colorClasses = {
    primary: 'text-primary',
    danger: 'text-red-600',
    success: 'text-emerald-600',
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/50 backdrop-blur-xs px-4">
      <div className="bg-white rounded-lg max-w-md w-full shadow-lg border border-gray-200 overflow-hidden font-sans">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-gray-800 text-base">
            <AlertCircle className={`h-5 w-5 ${colorClasses[variant]}`} />
            <span>{title}</span>
          </div>
          <button onClick={onCancel} className="text-gray-400 hover:text-gray-500 cursor-pointer">
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Message */}
        <div className="p-6">
          <p className="text-sm text-gray-600 leading-relaxed font-medium">
            {message}
          </p>
        </div>

        {/* Action buttons footer */}
        <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-end gap-3">
          <Button variant="outline" size="sm" onClick={onCancel}>
            {cancelText}
          </Button>
          <Button variant={variant} size="sm" onClick={onConfirm}>
            {confirmText}
          </Button>
        </div>

      </div>
    </div>
  );
};

export default ConfirmationModal;
