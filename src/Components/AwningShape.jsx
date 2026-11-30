import React from 'react';
import '../Styles/AwningShape.css';

function AwningShape() {
  return (
    <div className="awning-wrapper">
      <div className="awning-top-trim" />
      <div className="awning-stripes">
        {Array.from({ length: 20 }).map((_, index) => (
          <div key={index} className="awning-stripe" />
        ))}
      </div>
    </div>
  );
}

export default AwningShape;
