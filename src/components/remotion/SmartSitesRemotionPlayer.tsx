import React from 'react';
import { Player } from '@remotion/player';
import { SmartSitesMotionComposition } from './SmartSitesMotionComposition';

export const SmartSitesRemotionPlayer: React.FC = () => {
  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
      <Player
        component={SmartSitesMotionComposition}
        durationInFrames={180}
        compositionWidth={1920}
        compositionHeight={1080}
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
