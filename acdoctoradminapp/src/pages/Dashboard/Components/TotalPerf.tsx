import React from 'react';

// Inline CSS injected on mount
const style = `
.perf-container {
  background: #181818;
  width: "100%";
  height: 380px;
  border-radius: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 24px;
//   box-shadow: 0 0 10px 0 #2226;
}
.perf-title {
  color: #fff;
  font-size: 1.35rem;
  font-weight: 600;
  margin-bottom: 6px;
  font-family: 'Arial Rounded MT Bold', Arial, sans-serif;
  letter-spacing: 0.5px;
}
.perf-chartwrap {
  position: relative;
  width: 230px;
  height: 230px;
  margin: 20px 0 10px;
}
.perf-chart-center {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -55%);
  text-align: center;
  z-index: 2;
  color: #fff;
  width: 160px;
}
.perf-chart-label {
  font-size: 1rem;
  font-weight: 400;
  margin-bottom: 6px;
  letter-spacing: 0.1em;
}
.perf-chart-value {
  font-size: 2.6rem;
  font-weight: 700;
  letter-spacing: 0.02em;
}
.perf-legends {
  display: flex;
  flex-direction: row;
  gap: 20px;
  margin-top: 28px;
  font-size: 1.07rem;
  color: #bbb;
  font-family: 'Arial Rounded MT Bold', Arial, sans-serif;
  letter-spacing: 0.2px;
}
.perf-legends .dot {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  margin-right: 7px;
  display: inline-block;
}
.perf-chart-labelbox {
  position: absolute;
  background: #fff;
  color: #181818;
  border-radius: 50%;
  font-weight: 700;
  font-size: 1.18em;
  border: none;
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 8px #0001;
  z-index: 3;
  font-family: 'Arial Rounded MT Bold', Arial, sans-serif;
}
`;

const segments = [
  { percent: 78, color: '#e94041', label: 'Retail', value: '78%' },
  { percent: 22, color: '#c9c9c9', label: 'Large Scale', value: '22%' },
  { percent: 25, color: '#706f73', label: 'HNI', value: '25%' },
  { percent: 40, color: '#bdbcc1', label: 'SME', value: '40%' },
];
const CIRCUM = 2 * Math.PI * 92;

// Inject style tag only once
function useStyle() {
  React.useEffect(() => {
    if (!document.getElementById('perfchart-css')) {
      const tag = document.createElement('style');
      tag.id = 'perfchart-css';
      tag.innerHTML = style;
      document.head.appendChild(tag);
    }
  }, []);
}

// Utility to get arc's center angle (in deg) for label placement
function getLabelAngle(start: number, percent: number) {
  return (start + percent / 2) * 3.6 - 90;
}

function polarToXY(cx: number, cy: number, r: number, angle_deg: number) {
  const rad = (angle_deg * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function DonutChart() {
  let acc = 0;
  return (
    <svg width="230" height="230">
      <g>
        {segments.map((seg, i) => {
          const dash = (seg.percent / 100) * CIRCUM;
          const gap = CIRCUM - dash;
          const offset = (acc / 100) * CIRCUM;
          const el = (
            <circle
              key={i}
              r="92"
              cx="115"
              cy="115"
              fill="none"
              stroke={seg.color}
              strokeWidth="32"
              strokeDasharray={`${dash} ${gap}`}
              strokeDashoffset={-offset}
              style={{ transition: 'stroke-dashoffset 0.3s' }}
            />
          );
          acc += seg.percent;
          return el;
        })}
      </g>
    </svg>
  );
}

function ChartLabels() {
  // For pixel-perfect, position each label 117px from center at arc mid-angle
  let acc = 0;
  const cx = 115,
    cy = 115,
    r = 108;
  return (
    <>
      {segments.map((seg, idx) => {
        const start = acc;
        const midAngle = getLabelAngle(start, seg.percent);
        const pos = polarToXY(cx, cy, r, midAngle);
        acc += seg.percent;
        return (
          <div
            key={idx}
            className="perf-chart-labelbox"
            style={{
              left: pos.x - 24, // 48/2
              top: pos.y - 24,
            }}
          >
            {seg.value}
          </div>
        );
      })}
    </>
  );
}

export function PerformanceChart() {
  useStyle();
  return (
    <div className="perf-container" style={{ width: '100%' }}>
      <div className="perf-title">Overall Performance</div>
      <div className="perf-chartwrap">
        <DonutChart />
        <div className="perf-chart-center">
          <div className="perf-chart-label">Total Count</div>
          <div className="perf-chart-value">350k</div>
        </div>
        <ChartLabels />
      </div>
      <div className="perf-legends">
        <span>
          <span className="dot" style={{ background: '#e94041' }} />
          Retail
        </span>
        <span>
          <span className="dot" style={{ background: '#706f73' }} />
          HNI
        </span>
        <span>
          <span className="dot" style={{ background: '#bdbcc1' }} />
          SME
        </span>
        <span>
          <span className="dot" style={{ background: '#c9c9c9' }} />
          Large Scale
        </span>
      </div>
    </div>
  );
}
