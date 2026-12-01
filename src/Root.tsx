import React from 'react';
import {Composition} from 'remotion';
import {KupuKupuMenari} from './KupuKupuMenari';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="KupuKupuMenari16x9"
        component={KupuKupuMenari}
        durationInFrames={128 * 30}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="KupuKupuMenari9x16"
        component={KupuKupuMenari}
        durationInFrames={128 * 30}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
