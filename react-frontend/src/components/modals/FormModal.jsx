import React from 'react';
import { X } from 'lucide-react';

export const FormModal = ({
  isOpen,
  title = 'Sourcing Form',
  onClose,
  children,
  maxWidth = 'max-w-lg', // 'max-w-md', 'max-w-lg', 'max-w-2xl'
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/50 backdrop-blur-xs px-4">
      <div className={`bg-white rounded-lg ${maxWidth} w-full shadow-lg border border-gray-200 overflow-hidden font-sans`}>
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <h3 className="font-extrabold text-gray-800 text-base">
            {title}
          </h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-500 cursor-pointer">
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content Panel */}
        <div className="p-6 max-h-[80vh] overflow-y-auto">
          {children}
        </div>

      </div>
    </div>
  );
};

export default FormModal;
