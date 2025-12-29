import React from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import {
  Box,
  CardContent,
  Grid,
  Typography,
  Divider,
  AppBar,
  Toolbar,
  Avatar,
  TextField,
  InputAdornment,
} from '@mui/material';
import 'chart.js/auto';
import { Search, Person } from '@mui/icons-material';
import { useAuth } from '../store/AuthContext';
import { Images } from '../assets';
import withComponentAuth from '../hoc/withComponentAuth';
import { RevenueChart } from './Dashboard/Components/Revenue';
import { WeeklyTaskCard } from './Dashboard/Components/Tasks';
import { DonutComponent } from './Dashboard/Components/Enquries';
import { PerformanceChart } from './Dashboard/Components/TotalPerf';
import { UserPerformanceCard } from './Dashboard/Components/TotalUserPerf';
import { DashboardBookings } from './Dashboard/Components/Bookings';

const theme = createTheme({
  palette: {
    mode: 'dark',
    background: {
      default: '#1C1C1C',
      paper: '#1E1E1E',
    },
    text: {
      primary: '#FFFFFF',
      secondary: '#B0B0B0',
    },
  },
  typography: {
    fontFamily: 'Roboto, Arial, sans-serif',
  },
});
//  backgroundColor: '#1C1C1C',
const Dashboard = () => {
  const { authState } = useAuth();
  console.log('authState', authState);

  return (
    <ThemeProvider theme={theme}>
      <Header adminType={authState.userType!} adminName={'Jessica'} />

      <Divider />
      <Box sx={{ padding: 2 }}>
        {/* Summary Cards */}

        <Grid container spacing={2} mb={2}>
          <Grid item xs={12} md={12}>
            <Box sx={{ display: 'flex', gap: 2 }}>
              {summaryData.map((item, index) => (
                <Box flex={1} key={index}>
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      borderRadius: 3,
                      height: '100%',
                      width: '100%',
                      backgroundColor: '#181818',
                    }}
                  >
                    <Typography style={{ flex: 1.7, textAlign: 'center' }}>
                      {item.icon}
                    </Typography>
                    <CardContent sx={{ flex: 1.9 }}>
                      {' '}
                      <Typography variant="h5" fontWeight={'bold'}>
                        {item.value}
                      </Typography>
                      <Typography variant="body2" color={'gray'}>
                        {item.label}
                      </Typography>
                      <Typography variant="body2" color={'gray'}>
                        {item.labelText}{' '}
                        <Typography
                          component="span"
                          variant="body2"
                          color="#0BE600"
                          fontWeight="bold"
                        >
                          {item.count + '+'}
                        </Typography>
                      </Typography>
                    </CardContent>
                  </Box>
                </Box>
              ))}
            </Box>
          </Grid>
          <Grid item xs={12} md={6}>
            <DonutComponent />
          </Grid>
          <Grid item xs={12} md={6}>
            <WeeklyTaskCard />
          </Grid>
        </Grid>
        <Grid container spacing={2}>
          {/* Revenue Section */}
          <Grid item xs={12} md={4}>
            <RevenueChart />
          </Grid>
          {/* Overall User Performance */}
          <Grid item xs={12} md={4}>
            <PerformanceChart />
          </Grid>
          {/* Overall Performance */}
          <Grid item xs={12} md={4}>
            <UserPerformanceCard />
          </Grid>

          <Grid item xs={12} md={12}>
            <DashboardBookings />
          </Grid>
        </Grid>
      </Box>
    </ThemeProvider>
  );
};

export default withComponentAuth(Dashboard);

const Header = ({
  adminType,
  adminName,
}: {
  adminType: string;
  adminName: string;
}) => {
  return (
    <AppBar position="static" color="transparent" elevation={0} sx={{ my: 2 }}>
      <Toolbar sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <Box>
          <Typography variant="subtitle1" color="textSecondary">
            Hi {adminName}
          </Typography>
          <Typography variant="h4" color={'white'}>
            Welcome Back
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <TextField
            variant="outlined"
            placeholder="Search anything"
            size="small"
            // onChange={(e) => onSearch?.(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search style={{ color: '#aaa' }} />
                </InputAdornment>
              ),
              sx: {
                borderRadius: 2,
                backgroundColor: '#333',
                color: 'white',
                '& .MuiOutlinedInput-notchedOutline': {
                  borderColor: '#555',
                },
                '&:hover .MuiOutlinedInput-notchedOutline': {
                  borderColor: '#777',
                },
                '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                  borderColor: '#d32f2f',
                },
              },
            }}
            sx={{ width: 280 }}
          />

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Avatar sx={{ width: 60, height: 60 }}>
              <Person sx={{ fontSize: 36, color: 'white' }} />
            </Avatar>
            <Box>
              <Typography variant="h6" color="white">
                {adminName + ' ' + 'Alba'}
              </Typography>
              <Typography variant="subtitle2" color="textSecondary">
                {adminType}
              </Typography>
            </Box>
          </Box>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

const summaryData = [
  {
    label: 'Total Users',
    value: 185,
    icon: (
      <img
        src={Images.GROUPICON}
        alt="Service Icon"
        style={{ width: 75, height: 75 }}
      />
    ),
    labelText: 'Last Week',
    count: 150,
  },
  {
    label: 'Total Technicians',
    value: 185,
    icon: (
      <img
        src={Images.TECHNICIANICON}
        alt="Service Icon"
        style={{ width: 75, height: 75 }}
      />
    ),
    labelText: 'Last Week',
    count: 150,
  },
  {
    label: 'Total Bookings',
    value: 185,
    icon: (
      <img
        src={Images.BOOKINGICON}
        alt="Service Icon"
        style={{ width: 75, height: 75 }}
      />
    ),
    labelText: 'Last Week',
    count: 150,
  },
  {
    label: 'Total Enquiry',
    value: 5789,
    icon: (
      <img
        src={Images.ENQUIRIESICON}
        alt="Service Icon"
        style={{ width: 75, height: 75 }}
      />
    ),
    labelText: 'Last Week',
    count: 150,
  },
  {
    label: 'Total Revenue',
    value: 12910,
    icon: (
      <img
        src={Images.REVENUEICON}
        alt="Service Icon"
        style={{ width: 75, height: 75 }}
      />
    ),
    labelText: 'Last Week',
    count: 150,
  },
];
