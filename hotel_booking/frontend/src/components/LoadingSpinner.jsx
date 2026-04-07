import React from 'react';

const LoadingSpinner = ({ text = 'Loading...' }) => (
  <div className="min-h-[50vh] flex flex-col items-center justify-center gap-4 w-full">
    <span className="loading loading-spinner loading-lg text-primary"></span>
    <p className="text-base-content/60 font-medium animate-pulse">{text}</p>
  </div>
);

export default LoadingSpinner;
