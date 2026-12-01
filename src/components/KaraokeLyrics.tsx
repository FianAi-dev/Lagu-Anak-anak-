import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {LYRICS} from '../lyrics';

export const KaraokeLyrics: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  const isPortrait = height > width;
  const currentSec = frame / fps;

  const activeLine = LYRICS.find(
    (line) => currentSec >= line.startSec && currentSec < line.endSec
  );

  if (!activeLine) {
    return null;
  }

  const lineStartFrame = Math.round(activeLine.startSec * fps);
  const pop = spring({
    frame: frame - lineStartFrame,
    fps,
    config: {damping: 12, stiffness: 180},
  });

  const progress = interpolate(
    currentSec,
    [activeLine.startSec, activeLine.endSec],
    [0, 100],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}
  );

  const badgeColors: Record<string, string> = {
    intro: '#FF924C',
    chorus: '#FF595E',
    verse: '#1982C4',
    break: '#8AC926',
    outro: '#6A4C93',
  };

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'flex-end',
        alignItems: 'center',
        paddingBottom: isPortrait ? 170 : 95,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          transform: `scale(${0.85 + pop * 0.15})`,
          backgroundColor: 'rgba(255, 255, 255, 0.92)',
          border: `6px solid ${badgeColors[activeLine.section] || '#FF595E'}`,
          borderRadius: isPortrait ? 34 : 42,
          padding: isPortrait ? '22px 36px' : '26px 56px',
          boxShadow: '0 18px 40px rgba(0, 0, 0, 0.16)',
          maxWidth: isPortrait ? '88%' : '84%',
          textAlign: 'center',
        }}
      >
        <div
          style={{
            fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
            fontSize: isPortrait ? 48 : 64,
            fontWeight: 900,
            color: '#2B2D42',
            letterSpacing: 0.5,
            lineHeight: 1.22,
          }}
        >
          {activeLine.text}
        </div>
        <div
          style={{
            marginTop: 16,
            height: 12,
            width: '100%',
            backgroundColor: '#E9ECEF',
            borderRadius: 999,
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              height: '100%',
              width: `${progress}%`,
              backgroundColor: badgeColors[activeLine.section] || '#FF595E',
              borderRadius: 999,
            }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};
