import React from 'react';

const FeatureCard = ({ icon, color, title }) => {
  return (
    <div className="feature-tile p-4 rounded shadow h-100">
      <i className={`bi ${icon} fs-1 ${color} mb-2 animate-icon`}></i>
      <h5>{title}</h5>
    </div>
  );
};

export default FeatureCard;