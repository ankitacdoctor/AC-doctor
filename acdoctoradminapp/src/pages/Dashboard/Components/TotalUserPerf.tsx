import React from 'react';

type ProgressCircleProps = {
  value: number;
  min: number;
  max: number;
  size?: number;
};

const ProgressCircle = ({
  value,
  min,
  max,
  size = 170,
}: ProgressCircleProps) => {
  // Background arc is wider, progress arc is thinner
  const bgStroke = size * 0.18; // Wide dark background arc
  const fgStroke = size * 0.09; // Thin white progress arc
  // Use the widest stroke for radius calculation
  const radius = size / 2 - bgStroke / 2;
  const circumference = 2 * Math.PI * radius;
  const percent = Math.max(0, Math.min(1, (value - min) / (max - min)));
  const offset = circumference - percent * circumference;

  return (
    <svg width={size} height={size}>
      {/* Wide dark background ring */}
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        stroke="#232323"
        strokeWidth={bgStroke}
        fill="none"
      />
      {/* Thin white progress arc */}
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        stroke="#E5E5E5"
        strokeWidth={fgStroke}
        fill="none"
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        strokeLinecap="round"
        style={{
          transition: 'stroke-dashoffset 0.6s cubic-bezier(0.4,0,0.2,1)',
        }}
      />
    </svg>
  );
};
export function UserPerformanceCard() {
  const SIZE = '100%'; // Card size, make bigger/smaller as needed
  const RING = 250;
  return (
    <div
      style={{
        width: SIZE,
        height: SIZE,
        background: '#181818',
        borderRadius: 20,
        color: '#fff',
        fontFamily: 'Inter, Arial, sans-serif',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'space-between',
        boxShadow: '0 4px 24px rgba(0,0,0,0.3)',
        padding: '28px 0 18px 0',
        boxSizing: 'border-box',
      }}
    >
      <div style={{ fontWeight: 500, fontSize: '1.16rem', marginBottom: 2 }}>
        Overall User Performance
      </div>
      <div
        style={{
          position: 'relative',
          width: RING,
          height: RING,
          margin: '0 auto 5px auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <ProgressCircle value={350} min={0} max={500} size={RING} />
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              background: '#232323',
              borderRadius: '50%',
              width: 46,
              height: 46,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 6,
            }}
          >
            <svg width="22" height="22" fill="#fff" viewBox="0 0 24 24">
              <circle cx="12" cy="8" r="4" />
              <path d="M12 14c-4.418 0-8 2.239-8 5v1h16v-1c0-2.761-3.582-5-8-5z" />
            </svg>
          </div>
          <div
            style={{
              fontSize: '2.7rem',
              fontWeight: 700,
              letterSpacing: '-2px',
              marginTop: 0,
            }}
          >
            350
          </div>
        </div>
      </div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          gap: 22,
          fontSize: '1.07rem',
          width: '100%',
          marginTop: 8,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 5,
            color: '#e5e5e5',
            fontWeight: 600,
          }}
        >
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: '50%',
              background: '#e5e5e5',
              display: 'inline-block',
            }}
          />
          <span style={{ fontWeight: 600 }}>New User</span>
          <span style={{ opacity: 0.68, marginLeft: 2, fontWeight: 400 }}>
            5.6K
          </span>
        </div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 5,
            color: '#858585',
            fontWeight: 600,
          }}
        >
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: '50%',
              background: '#858585',
              display: 'inline-block',
            }}
          />
          <span style={{ fontWeight: 600 }}>Returning User</span>
          <span style={{ opacity: 0.68, marginLeft: 2, fontWeight: 400 }}>
            5.9K
          </span>
        </div>
      </div>
    </div>
  );
}
