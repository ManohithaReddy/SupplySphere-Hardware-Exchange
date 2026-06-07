import React from 'react';

export const StatCard = ({
  title,
  value,
  changeText,
  changeType = 'neutral', // 'up', 'down', 'neutral'
  icon: Icon,
  colorScheme = 'blue', // 'blue', 'green', 'purple', 'amber', 'red'
}) => {
  const iconColors = {
    blue: 'bg-blue-100 text-blue-600',
    green: 'bg-emerald-100 text-emerald-600',
    purple: 'bg-purple-100 text-purple-600',
    amber: 'bg-amber-100 text-amber-600',
    red: 'bg-red-100 text-red-600',
  };

  const changeColors = {
    up: 'text-emerald-600 font-bold',
    down: 'text-red-600 font-bold',
    neutral: 'text-gray-500 font-medium',
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-5 font-sans shadow-sm flex items-start gap-4">
      {Icon && (
        <div className={`h-12 w-12 rounded-lg flex items-center justify-center text-lg flex-shrink-0 ${iconColors[colorScheme]}`}>
          <Icon className="h-6 w-6" />
        </div>
      )}
      <div className="flex-1 min-w-0">
        <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1 truncate">
          {title}
        </div>
        <div className="text-2xl font-extrabold text-gray-800 leading-tight">
          {value}
        </div>
        {changeText && (
          <div className={`text-xs mt-1.5 truncate ${changeColors[changeType]}`}>
            {changeText}
          </div>
        )}
      </div>
    </div>
  );
};

export default StatCard;
