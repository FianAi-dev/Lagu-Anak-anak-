import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';

const Flower: React.FC<{
  x: number;
  y: number;
  petalColor: string;
  scale?: number;
  beatOffset?: number;
}> = ({x, y, petalColor, scale = 1, beatOffset = 0}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const bounce = Math.sin((t * 2 + beatOffset) * Math.PI) * 8;
  const sway = Math.sin(t * 2.2 + beatOffset) * 6;

  return (
    <g transform={`translate(${x}, ${y + bounce}) scale(${scale}) rotate(${sway})`}>
      <rect x="-6" y="0" width="12" height="110" rx="6" fill="#2E9E47" />
      <ellipse cx="-24" cy="58" rx="22" ry="11" transform="rotate(-25 -24 58)" fill="#3CC158" />
      <ellipse cx="24" cy="70" rx="22" ry="11" transform="rotate(25 24 70)" fill="#3CC158" />
      {[0, 60, 120, 180, 240, 300].map((angle) => (
        <circle
          key={angle}
          cx={Math.cos((angle * Math.PI) / 180) * 28}
          cy={Math.sin((angle * Math.PI) / 180) * 28}
          r="20"
          fill={petalColor}
        />
      ))}
      <circle cx="0" cy="0" r="18" fill="#FFD93D" />
      <circle cx="-6" cy="-3" r="3" fill="#3B2F2F" />
      <circle cx="6" cy="-3" r="3" fill="#3B2F2F" />
      <path d="M -6 5 Q 0 11 6 5" stroke="#3B2F2F" strokeWidth="2.8" fill="none" strokeLinecap="round" />
    </g>
  );
};

const Butterfly: React.FC<{
  baseX: number;
  baseY: number;
  color: string;
  speed?: number;
  phase?: number;
  rangeX?: number;
}> = ({baseX, baseY, color, speed = 1, phase = 0, rangeX = 160}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  const x = baseX + Math.sin(t * 0.9 * speed + phase) * rangeX;
  const y = baseY + Math.cos(t * 1.6 * speed + phase) * 55;
  const wingScale = 0.45 + Math.abs(Math.sin(t * 9 * speed + phase)) * 0.55;

  return (
    <g transform={`translate(${x}, ${y})`}>
      <g transform={`scale(${wingScale}, 1)`}>
        <ellipse cx="-26" cy="-12" rx="26" ry="20" fill={color} />
        <ellipse cx="-20" cy="14" rx="18" ry="14" fill={color} opacity="0.85" />
        <ellipse cx="26" cy="-12" rx="26" ry="20" fill={color} />
        <ellipse cx="20" cy="14" rx="18" ry="14" fill={color} opacity="0.85" />
        <circle cx="-26" cy="-12" r="7" fill="#FFF7AE" />
        <circle cx="26" cy="-12" r="7" fill="#FFF7AE" />
      </g>
      <rect x="-5" y="-22" width="10" height="44" rx="5" fill="#4A3525" />
      <path d="M -2 -22 Q -12 -36 -18 -32" stroke="#4A3525" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M 2 -22 Q 12 -36 18 -32" stroke="#4A3525" strokeWidth="3" fill="none" strokeLinecap="round" />
    </g>
  );
};

const Waterfall: React.FC<{x: number; y: number; width: number; height: number}> = ({x, y, width, height}) => {
  const frame = useCurrentFrame();
  
  return (
    <g transform={`translate(${x}, ${y})`}>
      <defs>
        <linearGradient id="waterGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#AEEAFF" />
          <stop offset="50%" stopColor="#6FD6FF" />
          <stop offset="100%" stopColor="#4DA6FF" />
        </linearGradient>
      </defs>
      
      {/* Rocks behind */}
      <path d={`M -40 ${height} L 0 0 L ${width} 0 L ${width + 40} ${height} Z`} fill="#4A4A4A" />
      
      {/* Main Stream */}
      <path d={`M 0 0 L ${width} 0 L ${width + 20} ${height} L -20 ${height} Z`} fill="url(#waterGrad)" opacity="0.9" />
      
      {/* Animated Water Streaks */}
      {Array.from({length: 12}).map((_, i) => {
        const speed = 15 + (i % 3) * 5;
        const offset = (frame * speed + i * 100) % height;
        const xPos = (i / 11) * width;
        return (
          <rect
            key={i}
            x={xPos - 2}
            y={offset}
            width="4"
            height="40"
            fill="white"
            opacity="0.6"
            rx="2"
          />
        );
      })}

      {/* Mist/Splash at bottom */}
      {Array.from({length: 10}).map((_, i) => {
        const splashFrame = (frame + i * 10) % 30;
        const scale = splashFrame / 30;
        return (
          <ellipse
            key={i}
            cx={(width / 2) + (Math.sin(i * 1.5) * width * 0.7)}
            cy={height - 5}
            rx={30 * scale + 10}
            ry={15 * scale + 5}
            fill="white"
            opacity={1 - scale}
          />
        );
      })}
    </g>
  );
};

export const GardenScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  const isPortrait = height > width;
  const t = frame / fps;

  const sunRotate = t * 14;
  const cloudWrap = width + 400;
  const cloud1X = ((t * 35) % cloudWrap) - 200;
  const cloud2X = ((t * 24 + width * 0.5) % cloudWrap) - 200;
  const cloud3X = ((t * 42 + width * 0.25) % cloudWrap) - 200;
  const cloud4X = ((t * 30 + width * 0.75) % cloudWrap) - 200;
  
  const birdBob1 = Math.sin(t * 4) * 10;
  const birdBob2 = Math.sin(t * 3.5 + 2) * 12;

  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg, #6FD6FF 0%, #BBEBFF 62%, #FFF9D6 100%)'}}>
      <svg viewBox={`0 0 ${width} ${height}`} width={width} height={height}>
        {/* Matahari tersenyum */}
        <g transform={`translate(${isPortrait ? 850 : 1660}, ${isPortrait ? 210 : 190})`}>
          <g transform={`rotate(${sunRotate})`}>
            {Array.from({length: 12}).map((_, i) => (
              <rect
                key={i}
                x="-10"
                y="-145"
                width="20"
                height="38"
                rx="10"
                fill="#FFD93D"
                transform={`rotate(${i * 30})`}
              />
            ))}
          </g>
          <circle cx="0" cy="0" r="88" fill="#FFE14D" stroke="#FFB800" strokeWidth="6" />
          <circle cx="-28" cy="-12" r="9" fill="#3B2F2F" />
          <circle cx="28" cy="-12" r="9" fill="#3B2F2F" />
          <circle cx="-44" cy="10" r="11" fill="#FF9AA2" opacity="0.65" />
          <circle cx="44" cy="10" r="11" fill="#FF9AA2" opacity="0.65" />
          <path d="M -26 18 Q 0 42 26 18" stroke="#3B2F2F" strokeWidth="6" fill="none" strokeLinecap="round" />
        </g>

        {/* Awan-awan */}
        <g transform={`translate(${cloud1X}, ${isPortrait ? 310 : 160})`} fill="#FFFFFF" opacity="0.92">
          <circle cx="0" cy="20" r="46" />
          <circle cx="55" cy="5" r="58" />
          <circle cx="115" cy="22" r="44" />
          <rect x="-10" y="20" width="140" height="46" rx="23" />
        </g>
        <g transform={`translate(${cloud2X}, ${isPortrait ? 450 : 260}) scale(0.85)`} fill="#FFFFFF" opacity="0.88">
          <circle cx="0" cy="20" r="46" />
          <circle cx="55" cy="5" r="58" />
          <circle cx="115" cy="22" r="44" />
          <rect x="-10" y="20" width="140" height="46" rx="23" />
        </g>
        <g transform={`translate(${cloud3X}, ${isPortrait ? 150 : 100}) scale(0.7)`} fill="#FFFFFF" opacity="0.85">
          <circle cx="0" cy="20" r="46" />
          <circle cx="55" cy="5" r="58" />
          <circle cx="115" cy="22" r="44" />
          <rect x="-10" y="20" width="140" height="46" rx="23" />
        </g>
        <g transform={`translate(${cloud4X}, ${isPortrait ? 600 : 320}) scale(0.9)`} fill="#FFFFFF" opacity="0.9">
          <circle cx="0" cy="20" r="46" />
          <circle cx="55" cy="5" r="58" />
          <circle cx="115" cy="22" r="44" />
          <rect x="-10" y="20" width="140" height="46" rx="23" />
        </g>

        {/* Pegunungan menyatu di latar belakang */}
        <path 
          d={isPortrait 
            ? `M -100 1600 L 0 1000 L 300 800 L 540 900 L 780 800 L 1080 1000 L 1180 1600 Z` 
            : `M -100 1080 L 0 600 L 750 400 L 960 550 L 1170 400 L 1920 600 L 2020 1080 Z`} 
          fill="#4A4A4A" 
        />

        {/* Waterfall */}
        <Waterfall 
          x={isPortrait ? width * 0.3 : width * 0.4} 
          y={isPortrait ? 800 : 400} 
          width={isPortrait ? 150 : 220} 
          height={isPortrait ? 600 : 450} 
        />

        {/* Bukit hijau */}
        {isPortrait ? (
          <>
            <path d="M 0 1320 Q 280 1200 540 1300 T 1080 1260 L 1080 1920 L 0 1920 Z" fill="#6EE06E" />
            <path d="M 0 1440 Q 320 1350 620 1450 T 1080 1400 L 1080 1920 L 0 1920 Z" fill="#48C958" />
          </>
        ) : (
          <>
            <path d="M 0 780 Q 480 650 960 760 T 1920 730 L 1920 1080 L 0 1080 Z" fill="#6EE06E" />
            <path d="M 0 850 Q 520 770 1080 860 T 1920 820 L 1920 1080 L 0 1080 Z" fill="#48C958" />
          </>
        )}

        {/* Bunga warna-warni */}
        {isPortrait ? (
          <>
            <Flower x={150} y={1420} petalColor="#FF595E" scale={1.1} beatOffset={0} />
            <Flower x={360} y={1470} petalColor="#FFCA3A" scale={0.95} beatOffset={0.5} />
            <Flower x={580} y={1440} petalColor="#FF7EB9" scale={1.05} beatOffset={0.25} />
            <Flower x={790} y={1475} petalColor="#FF924C" scale={0.95} beatOffset={0.75} />
            <Flower x={950} y={1430} petalColor="#FF595E" scale={1.05} beatOffset={0.2} />
          </>
        ) : (
          <>
            <Flower x={220} y={840} petalColor="#FF595E" scale={1.15} beatOffset={0} />
            <Flower x={430} y={875} petalColor="#FFCA3A" scale={0.95} beatOffset={0.5} />
            <Flower x={710} y={860} petalColor="#FF7EB9" scale={1.05} beatOffset={0.25} />
            <Flower x={1230} y={865} petalColor="#FF924C" scale={1.0} beatOffset={0.75} />
            <Flower x={1480} y={850} petalColor="#FF595E" scale={1.15} beatOffset={0.15} />
            <Flower x={1720} y={880} petalColor="#FFCA3A" scale={0.95} beatOffset={0.65} />
          </>
        )}

        {/* Burung-burung */}
        <g transform={`translate(${isPortrait ? 210 : 340}, ${(isPortrait ? 650 : 390) + birdBob1})`}>
          <ellipse cx="0" cy="0" rx="38" ry="28" fill="#4DA6FF" />
          <circle cx="24" cy="-14" r="20" fill="#4DA6FF" />
          <polygon points="40,-14 60,-8 40,-2" fill="#FFB800" />
          <circle cx="30" cy="-18" r="4" fill="#1E1E1E" />
          <ellipse cx="-10" cy="4" rx="20" ry="12" fill="#80C1FF" />
        </g>
        <g transform={`translate(${isPortrait ? 800 : 1500}, ${(isPortrait ? 500 : 250) + birdBob2}) scale(0.8)`}>
          <ellipse cx="0" cy="0" rx="38" ry="28" fill="#FF924C" />
          <circle cx="24" cy="-14" r="20" fill="#FF924C" />
          <polygon points="40,-14 60,-8 40,-2" fill="#FFB800" />
          <circle cx="30" cy="-18" r="4" fill="#1E1E1E" />
          <ellipse cx="-10" cy="4" rx="20" ry="12" fill="#FFB800" />
        </g>

        {/* Kupu-kupu menari */}
        <Butterfly baseX={isPortrait ? 340 : 620} baseY={isPortrait ? 820 : 430} color="#FF7EB9" speed={1.0} phase={0} rangeX={isPortrait ? 110 : 160} />
        <Butterfly baseX={isPortrait ? 680 : 1020} baseY={isPortrait ? 730 : 360} color="#FFA94D" speed={1.2} phase={2.1} rangeX={isPortrait ? 110 : 160} />
        <Butterfly baseX={isPortrait ? 520 : 1380} baseY={isPortrait ? 960 : 470} color="#B197FC" speed={0.9} phase={4.2} rangeX={isPortrait ? 120 : 160} />
      </svg>
    </AbsoluteFill>
  );
};
