import { KeyboardArrowDown } from '@mui/icons-material';
import { Box, Typography } from '@mui/material';

const weeklyData = [
  { day: 'Sun', value: 60, active: true },
  { day: 'Mon', value: 80, active: false },
  { day: 'Tue', value: 40, active: true },
  { day: 'Wed', value: 65, active: false },
  { day: 'Thu', value: 60, active: true },
  { day: 'Fri', value: 25, active: false },
  { day: 'Sat', value: 60, active: true },
];

const chartHeight = 160;
const barWidth = 22;
const maxVal = 80;
const yTicks = [0, 20, 40, 60, 80];

export const WeeklyTaskCard = ({ height = '100%' }) => (
  <Box
    sx={{
      bgcolor: '#181818',
      borderRadius: 3,
      p: 2,
      height: height,
      // minWidth: 340,
      width: '100%',
      // maxWidth: 560,
      // boxShadow: '0 1px 10px 0 #18181830',
      display: 'flex',
      flexDirection: 'column',
    }}
  >
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        mb: 2.5,
      }}
    >
      <Typography
        variant="h5"
        fontWeight={700}
        sx={{ color: '#fff', fontSize: 22 }}
      >
        Weekly Task
      </Typography>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          bgcolor: '#232323',
          border: '1px solid #313131',
          borderRadius: 1,
          px: 1.5,
          py: 0.4,
          fontSize: 15,
          color: '#fff',
          fontWeight: 500,
          cursor: 'pointer',
          gap: 0.5,
        }}
      >
        Weekly
        <KeyboardArrowDown sx={{ fontSize: 20, color: '#bbb' }} />
      </Box>
    </Box>
    <Box sx={{ position: 'relative', height: chartHeight + 48, mt: 0.2 }}>
      {/* Grid lines and Y-axis labels */}
      <Box
        sx={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: '100%',
          height: chartHeight,
          zIndex: 0,
        }}
      >
        {yTicks.map((val) => (
          <Box
            key={val}
            sx={{
              position: 'absolute',
              top: `${(1 - val / maxVal) * chartHeight}px`,
              left: 0,
              width: '100%',
              borderTop: '1px solid #2c2c2c',
            }}
          >
            <Typography
              variant="caption"
              sx={{
                color: '#86878c',
                width: 26,
                textAlign: 'right',
                fontSize: 13,
                position: 'absolute',
                left: 0,
                top: '-8px',
                ml: '-7px',
              }}
            >
              {val}
            </Typography>
          </Box>
        ))}
      </Box>
      {/* Bars */}
      <Box
        sx={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 32, // more space below for x-axis
          height: chartHeight,
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          px: 5, // <- increased side padding
          zIndex: 1,
        }}
      >
        {weeklyData.map((d) => (
          <Box
            key={d.day}
            sx={{
              width: barWidth,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'flex-end',
            }}
          >
            <Box
              sx={{
                width: barWidth,
                height: `${(d.value / maxVal) * chartHeight}px`,
                borderRadius: '12px',
                background: d.active ? '#ffc2d4' : '#86878c',
                mb: 0,
                transition: 'height 0.2s',
              }}
            />
          </Box>
        ))}
      </Box>
      {/* X axis (day) labels moved lower and spaced from edges */}
      <Box
        sx={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0, // Further down
          width: '100%',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          px: 5, // Matches bar row px for clear even spacing
        }}
      >
        {weeklyData.map((d) => (
          <Typography
            key={d.day}
            sx={{
              color: '#d9d9d9',
              fontWeight: 400,
              fontSize: 16,
              textAlign: 'center',
              width: barWidth + 10,
            }}
          >
            {d.day}
          </Typography>
        ))}
      </Box>
    </Box>
  </Box>
);
