import React from 'react';

const VibeGauge = ({ label, score, colorClass }) => {
  // score will be a number from 1 to 10
  const percentage = score * 10;

  return (
    <div className="mb-6">
      <div className="flex justify-between mb-2">
        <span className="text-sm font-semibold text-gray-700">{label}</span>
        <span className="text-sm font-bold text-gray-900">{score}/10</span>
      </div>
      
      {/* The Background Bar */}
      <div className="w-full bg-gray-200 rounded-full h-4 shadow-inner">
        {/* The Colored Progress Bar */}
        <div 
          className={`h-4 rounded-full transition-all duration-1000 ease-out ${colorClass}`}
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
};

export default VibeGauge;