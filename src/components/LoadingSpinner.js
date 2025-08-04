import React from 'react';

export const LoadingSpinner = ({ size = 'medium', color = 'primary' }) => {
  const sizeClasses = {
    small: 'w-4 h-4',
    medium: 'w-8 h-8',
    large: 'w-12 h-12'
  };

  const colorClasses = {
    primary: 'border-indigo-500',
    success: 'border-green-500',
    danger: 'border-red-500'
  };

  return (
    <div className="flex justify-center items-center">
      <div 
        className={`${sizeClasses[size]} ${colorClasses[color]} border-2 border-t-transparent rounded-full animate-spin`}
        style={{
          borderWidth: '2px',
          borderStyle: 'solid',
          borderColor: color === 'primary' ? '#6366f1' : color === 'success' ? '#10b981' : '#ef4444',
          borderTopColor: 'transparent',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite'
        }}
      ></div>
    </div>
  );
}; 