import React from 'react';
import smartSitesImg from '../../assets/images/smart_sites_improved_1789974204762.jpg';

export const SmartSitesMotionComposition: React.FC = () => {
  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden', backgroundColor: '#020617' }}>
      {/* Static Background Image */}
      <img
        src={smartSitesImg}
        alt="Space-Age Web Architecture"
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          filter: 'contrast(1.05) brightness(0.78)',
        }}
      />
    </div>
  );
};
