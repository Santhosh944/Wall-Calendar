import React from 'react';

const BindingDecor: React.FC = () => {
  return (
    <div className="flex justify-around items-center h-12 bg-gray-200 border-y border-gray-300 relative z-20">
      {[...Array(12)].map((_, i) => (
        <div key={i} className="flex flex-col items-center gap-1">
          <div className="w-4 h-4 rounded-full bg-gray-800 shadow-inner border-2 border-gray-400" />
          <div className="w-1 h-3 bg-gray-400 rounded-full" />
        </div>
      ))}
      <div className="absolute inset-0 bg-gradient-to-b from-black/5 to-transparent pointer-events-none" />
    </div>
  );
};

export default BindingDecor;
