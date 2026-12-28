import React from 'react';

const Loader = ({ text = 'Loading collections...' }) => {
  return (
    <div className="flex flex-col items-center justify-center py-16">
      <div className="relative w-12 h-12">
        <div className="absolute inset-0 rounded-full border-2 border-stone-200"></div>
        <div className="absolute inset-0 rounded-full border-2 border-stone-900 border-t-transparent animate-spin"></div>
      </div>
      {text && <p className="mt-4 text-xs tracking-widest uppercase text-stone-500 font-medium">{text}</p>}
    </div>
  );
};

export default Loader;
