import React from 'react';

const data = [
  { day: 'Sun', income: 20000, expenses: 5000 },
  { day: 'Mon', income: 9000, expenses: 7000 },
  { day: 'Tue', income: 13000, expenses: 4000 },
  { day: 'Wed', income: 19000, expenses: 12000 },
  { day: 'Thu', income: 7500, expenses: 6000 },
  { day: 'Fri', income: 9000, expenses: 25000 },
  { day: 'Sat', income: 16000, expenses: 10000 },
];

const maxValue = 25000;
const chartHeight = 180;
const yAxisMarks = [1000, 5000, 10000, 25000];

export function RevenueChart() {
  const scale = chartHeight / maxValue;
  return (
    <div
      style={{
        background: '#181818',
        borderRadius: 16,
        // width: 480,
        padding: '24px 28px 24px 28px',
        fontFamily: "'Poppins',sans-serif",
        color: '#fff',
        position: 'relative',
        boxSizing: 'border-box',
        userSelect: 'none',
      }}
    >
      {/* Header */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 10,
        }}
      >
        <span style={{ fontWeight: 700, fontSize: 18 }}>Revenue</span>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 13,
          }}
        >
          <label
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 3,
              cursor: 'default',
            }}
          >
            <input
              type="checkbox"
              checked
              readOnly
              style={{
                accentColor: '#fff',
                width: 15,
                height: 15,
                cursor: 'default',
              }}
            />
            <span style={{ fontSize: 13, fontWeight: 600, color: '#fff' }}>
              Income
            </span>
          </label>
          <label
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 3,
              cursor: 'default',
            }}
          >
            <input
              type="checkbox"
              checked
              readOnly
              style={{
                accentColor: '#888',
                width: 15,
                height: 15,
                cursor: 'default',
              }}
            />
            <span style={{ fontSize: 13, fontWeight: 600, color: '#888' }}>
              Expenses
            </span>
          </label>
          <div
            style={{
              background: '#232323',
              color: '#ccc',
              borderRadius: 8,
              padding: '6px 18px',
              fontWeight: 600,
              fontSize: 14,
              boxShadow: '0 2px 8px #0002',
              userSelect: 'none',
            }}
          >
            Weekly
          </div>
        </div>
      </div>
      <div style={{ fontWeight: 700, fontSize: 30, marginBottom: 20 }}>
        ₹20,340
      </div>
      {/* Chart Area */}
      <div
        style={{
          position: 'relative',
          height: chartHeight + 38,
          marginBottom: 4,
          display: 'flex',
          userSelect: 'none',
          boxSizing: 'border-box',
        }}
      >
        {/* Y-axis labels container */}
        <div
          style={{
            width: 50, // fixed width for y axis with labels
            height: chartHeight,
            position: 'relative',
            paddingLeft: 4,
            boxSizing: 'border-box',
            zIndex: 0,
            userSelect: 'none',
          }}
        >
          {yAxisMarks.map((val) => {
            const topPosition = chartHeight - val * scale;
            return (
              <div
                key={val}
                style={{
                  position: 'absolute',
                  top: topPosition,
                  left: 0,
                  width: '100%',
                  borderTop: '1px solid #2c2c2c',
                }}
              >
                {/* Full width background grid line */}
                <div
                  style={{
                    // position: 'relative',
                    // top: 0,
                    // left: 0,
                    width: '100%', // extend beyond wrapper width to the right (adjust if needed)
                    height: 1,
                    borderTop: '1px solid #2c2c2c',
                    backgroundColor: '#353535',
                    zIndex: 0,
                  }}
                />
                {/* Label */}
                <span
                  style={{
                    color: '#888',
                    fontSize: 12,
                    fontWeight: 600,
                    position: 'relative',
                    left: 0,
                    top: -10,
                    width: 40,
                    textAlign: 'right',
                    userSelect: 'none',
                    zIndex: 1,
                    display: 'inline-block',
                  }}
                >
                  {val >= 1000 ? `${val / 1000}k` : val}
                </span>
              </div>
            );
          })}
        </div>
        {/* Bars container */}
        <div
          style={{
            display: 'flex',
            flex: 1,
            gap: 0,
            zIndex: 1,
          }}
        >
          {data.map(({ day, income, expenses }) => (
            <div
              key={day}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                flex: 1,
                marginRight: 3,
                userSelect: 'none',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'flex-end',
                  justifyContent: 'center',
                  gap: 7,
                  height: chartHeight,
                  marginBottom: 8,
                }}
              >
                <div
                  style={{
                    width: 13,
                    height: income * scale,
                    background: '#fff',
                    borderRadius: 7,
                    boxShadow: '0 1px 3px rgba(255,255,255,0.15)',
                  }}
                />
                <div
                  style={{
                    width: 13,
                    height: expenses * scale,
                    background: '#888',
                    borderRadius: 7,
                    boxShadow: '0 1px 3px rgba(0,0,0,0.3)',
                  }}
                />
              </div>
              <span
                style={{
                  fontSize: 13,
                  color: '#bbb',
                  fontWeight: 600,
                  userSelect: 'none',
                }}
              >
                {day}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
