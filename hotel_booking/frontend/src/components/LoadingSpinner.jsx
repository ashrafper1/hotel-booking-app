import React from 'react';
const LoadingSpinner = ({ text = 'Loading...' }) => (
  <div className="spinner">{text}</div>
);
export default LoadingSpinner;
