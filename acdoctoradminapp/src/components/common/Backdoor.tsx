import { ArrowBack } from '@mui/icons-material';
import { Box, IconButton, Typography } from '@mui/material';

interface BackdoorProps {
  title: string;
}
export const Backdoor = ({ title }: BackdoorProps) => {
  return (
    <>
      {' '}
      <Box sx={{ display: 'flex', alignItems: 'center', padding: 3 }}>
        <IconButton
          onClick={() => window.history.back()}
          sx={{ mr: 2, color: '#FFFFFF' }}
        >
          <ArrowBack sx={{ color: 'white' }} />
        </IconButton>
        <Typography variant="h6" color={'#FFFFFF'}>
          {title}
        </Typography>
      </Box>
    </>
  );
};
