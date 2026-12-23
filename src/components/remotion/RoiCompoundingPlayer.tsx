import React from 'react';
import { Player } from '@remotion/player';
import { RoiCompoundingMotionComposition } from './RoiCompoundingMotionComposition';

interface RoiCompoundingPlayerProps {
  className?: string;
}

export const RoiCompoundingPlayer: React.FC<RoiCompoundingPlayerProps> = ({ className = '' }) => {
  return (
    <div className={`relative rounded-xl overflow-hidden pointer-events-none select-none ${className}`}>
      <Player
        component={RoiCompoundingMotionComposition}
        durationInFrames={180}
        compositionWidth={400}
        compositionHeight={240}
        fps={30}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
        }}
        autoPlay
        loop
        controls={false}
      />
    </div>
  );
};
