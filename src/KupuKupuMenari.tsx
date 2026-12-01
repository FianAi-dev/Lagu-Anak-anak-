import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig, interpolate} from 'remotion';
import {GardenScene} from './components/GardenScene';
import {KaraokeLyrics} from './components/KaraokeLyrics';

export const KupuKupuMenari: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  const isPortrait = height > width;
  const titleOpacity = interpolate(frame, [0, 15, fps * 4, fps * 5], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill>
      <Audio src={staticFile('kupu-kupu_menari_pagi_ini.mp4')} />
      <GardenScene />

      {titleOpacity > 0 && (
        <AbsoluteFill
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            opacity: titleOpacity,
            paddingBottom: isPortrait ? 320 : 220,
            paddingLeft: 40,
            paddingRight: 40,
          }}
        >
          <div
            style={{
              backgroundColor: '#FFE14D',
              border: '8px solid #FFFFFF',
              borderRadius: 44,
              padding: isPortrait ? '24px 40px' : '28px 64px',
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.18)',
              fontFamily: 'system-ui, -apple-system, sans-serif',
              fontSize: isPortrait ? 54 : 74,
              fontWeight: 900,
              color: '#D62828',
              textAlign: 'center',
            }}
          >
            Kupu-Kupu Menari Pagi Ini
          </div>
        </AbsoluteFill>
      )}

      <KaraokeLyrics />
    </AbsoluteFill>
  );
};
