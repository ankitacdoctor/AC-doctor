import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Button,
  Container,
  TextField,
  Typography,
  Snackbar,
  Alert,
  Grid,
  IconButton,
  InputAdornment,
} from '@mui/material';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import withUserAuth from '../hoc/withUserAuth';
import { AxiosError } from 'axios';
import { Images } from '../assets';
// import { AcDoctorLogo } from '../utils/images/images';

const Login: React.FC = ({ onLogin }: any) => {
  const [email, setEmail] = useState<string | null>(null);
  const [password, setPassword] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false); // State for password visibility
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [snackbarSeverity, setSnackbarSeverity] = useState<'success' | 'error'>(
    'error'
  );
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    if (isLoggingIn) {
      return;
    }
    if (!email || !password) {
      setSnackbarSeverity('error');
      setSnackbarMessage('Please enter both email and password.');
      setOpenSnackbar(true);
      return;
    }
    setIsLoggingIn(true);
    try {
      const { status, message } = await onLogin(email, password);

      if (status) {
        setSnackbarSeverity('success');
        setSnackbarMessage('Login successful!');
        navigate('/home');
      } else {
        setSnackbarSeverity('error');
        setSnackbarMessage(message || 'Login failed. Please try again.');
      }
    } catch (error: unknown) {
      setSnackbarSeverity('error');
      setSnackbarMessage(
        error instanceof AxiosError
          ? error.message
          : 'An unknown error occurred during login.'
      );
    } finally {
      setIsLoggingIn(false);
      setOpenSnackbar(true);
    }
  };

  const handleClickShowPassword = () => {
    setShowPassword((prev) => !prev);
  };

  return (
    <Container
      component="main"
      maxWidth="md"
      sx={{
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Grid
        container
        spacing={2}
        sx={{
          boxShadow: 5,
          borderRadius: 2,
          bgcolor: 'background.paper',
          padding: 4,
        }}
      >
        <Grid
          item
          xs={12}
          md={6}
          sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            borderRadius: 2,
            padding: 2,
          }}
        >
          <img
            src={Images.ACDOCTORLOGO}
            alt="AC Doctor Logo"
            style={{ maxWidth: '80%', maxHeight: '80%' }}
          />
        </Grid>
        <Grid
          item
          xs={12}
          md={6}
          sx={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
          }}
        >
          <Typography
            component="h1"
            variant="h4"
            sx={{ color: 'text.primary', mb: 2, fontWeight: 'bold' }}
          >
            Welcome Back!
          </Typography>
          <Typography
            component="p"
            variant="body1"
            sx={{ color: 'text.secondary', mb: 4 }}
          >
            Please enter your login details to access the admin panel.
          </Typography>
          <Box component="form" onSubmit={handleLogin} sx={{ width: '100%' }}>
            <TextField
              margin="normal"
              required
              fullWidth
              id="email"
              label="Email Address"
              name="email"
              autoComplete="email"
              autoFocus
              value={email || ''}
              onChange={(e) => setEmail(e.target.value)}
              sx={{ bgcolor: 'grey.900', color: 'white', mb: 2 }}
              InputLabelProps={{ shrink: true, style: { color: 'white' } }}
            />
            <TextField
              margin="normal"
              required
              fullWidth
              name="password"
              label="Password"
              type={showPassword ? 'text' : 'password'}
              id="password"
              autoComplete="current-password"
              value={password || ''}
              onChange={(e) => setPassword(e.target.value)}
              sx={{ bgcolor: 'grey.900', color: 'white', mb: 2 }}
              InputLabelProps={{ shrink: true, style: { color: 'white' } }}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      aria-label="toggle password visibility"
                      onClick={handleClickShowPassword}
                      edge="end"
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{
                mt: 3,
                mb: 2,
                bgcolor: 'primary.main',
                '&:hover': { bgcolor: 'primary.dark' },
                padding: 1.5,
              }}
            >
              Continue
            </Button>
          </Box>
        </Grid>
      </Grid>

      <Snackbar
        open={openSnackbar}
        autoHideDuration={6000}
        onClose={() => setOpenSnackbar(false)}
      >
        <Alert
          onClose={() => setOpenSnackbar(false)}
          severity={snackbarSeverity}
        >
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default withUserAuth(Login);
