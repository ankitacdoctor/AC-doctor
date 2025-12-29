import { Box, Checkbox, FormControlLabel, Typography } from '@mui/material';

export const DonutComponent = () => {
  return (
    <>
      <Box sx={{ padding: 2, bgcolor: '#181818', borderRadius: 3 }}>
        <Box display="flex" justifyContent="space-between" alignItems="center">
          {/* Left side content */}
          <Typography variant="h5" fontWeight="600">
            All Enquiries
          </Typography>
          {/* Right side checkboxes */}
          <Box display="flex" gap={2}>
            <FormControlLabel
              control={
                <Checkbox
                  sx={{
                    '&.Mui-checked': { color: '#FF5B5B' },
                  }}
                />
              }
              label="Chart"
            />
            <FormControlLabel
              control={
                <Checkbox
                  defaultChecked
                  sx={{
                    '&.Mui-checked': { color: '#FF5B5B' },
                  }}
                />
              }
              label="Show Value"
            />
          </Box>
        </Box>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-around',
            height: 240,
            marginTop: 1,
            borderTop: '1px solid #313131',
            paddingTop: 4,
            background: '#181818',
          }}
        >
          <DonutChart
            percentage={80}
            colors={['#FF5B5B', '#3f2727']}
            label="New Enquiries"
          />
          <DonutChart
            percentage={62}
            colors={['#407BFF', '#232b3f']}
            label="In Progress"
          />
          <DonutChart
            percentage={22}
            colors={['#00B074', '#183229']}
            label="Completed"
          />

          {/* New Enquiries */}
          {/* <Box textAlign="center">
                  <Doughnut data={newEnquiriesData} />
                  <Typography variant="h6" color={'#8A8D91'} mt={3}>
                    New Enquiries
                  </Typography>
                </Box> */}

          {/* In Progress */}
          {/* <Box textAlign="center">
                  <Doughnut data={inProgressData} />
                  <Typography variant="h6" color={'#8A8D91'} mt={3}>
                    In Progress
                  </Typography>
                </Box> */}

          {/* Completed */}
          {/* <Box textAlign="center">
                  <Doughnut data={completedData} />
                  <Typography variant="h6" color={'#8A8D91'} mt={3}>
                    Completed
                  </Typography>
                </Box> */}
        </Box>
      </Box>
    </>
  );
};
type DonutChartProps = {
  percentage: number;
  colors: [string, string]; // [filledColor, remainingColor]
  label: string;
  radius?: number;
  strokeWidth?: number;
};

const DonutChart: React.FC<DonutChartProps> = ({
  percentage,
  colors,
  label,
  radius = 60,
  strokeWidth = 18,
}) => {
  const normalizedRadius = radius - strokeWidth / 2;
  const circumference = 2 * Math.PI * normalizedRadius;
  const strokeDashoffset = circumference - (circumference * percentage) / 100;

  return (
    <div
      style={{
        position: 'relative',
        width: radius * 2,
        height: radius * 2,
        margin: '0 10px',
        display: 'inline-block',
      }}
    >
      <svg height={radius * 2} width={radius * 2}>
        <circle
          stroke={colors[1]}
          fill="none"
          cx={radius}
          cy={radius}
          r={normalizedRadius}
          strokeWidth={strokeWidth}
        />
        <circle
          stroke={colors[0]}
          fill="none"
          cx={radius}
          cy={radius}
          r={normalizedRadius}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="butt"
          // Rotate so filled portion starts on the right
          transform={`rotate(-90 ${radius} ${radius})`}
          style={{ transition: 'stroke-dashoffset 0.5s ease' }}
        />
        <circle fill="white" cx={radius} cy={radius} r={radius - strokeWidth} />
        <text
          x={radius}
          y={radius}
          textAnchor="middle"
          dominantBaseline="central"
          fontSize={radius / 2.8}
          fontWeight="bold"
          fill="#000"
        >
          {percentage}%
        </text>
      </svg>
      <div
        style={{
          width: '100%',
          textAlign: 'center',
          marginTop: 10,
          color: '#aaa',
          fontSize: 15,
        }}
      >
        {label}
      </div>
    </div>
  );
};
