import React, { useState } from 'react';
import {
  TextField,
  Button,
  Box,
  Typography,
  FormLabel,
  RadioGroup,
  FormControlLabel,
  Radio,
} from '@mui/material';
import { CreateUser } from '../../../services/users';
import useSnackbar from '../../../hooks/useSnackbar';
import { CustomerType } from '../../../utils/entities/type';
// Import the useSnackbar hook

interface FormData {
  fullName: string;
  phone: string;
  email: string;
  type: CustomerType;
}

const CreateUserComp = ({ onSaved, handleDrawerClose }: any) => {
  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    phone: '',
    email: '',
    type: 'RETAIL',
  });

  // Use custom hook for Snackbar
  const { showSnackbar, SnackbarComponent } = useSnackbar();

  const handleChange = (e: any) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    try {
      const status = await CreateUser({
        phoneNumber: formData.phone,
        countryCode: '+91', // Replace with actual country code if needed
        userName: formData.fullName,
        type: formData.type,

        email: formData.email,
      });

      if (status === 201) {
        showSnackbar('User created successfully!', 'success');

        setTimeout(() => {
          handleDrawerClose();
          if (onSaved) {
            onSaved(formData); // Trigger the onSaved callback with formData
          }
        }, 1500);
      } else {
        showSnackbar('Error: Failed to create user', 'error');
      }
    } catch (error: any) {
      showSnackbar(`Error: ${error.message}`, 'error');
    }
  };

  const handleReset = () => {
    setFormData({
      fullName: '',
      phone: '',
      email: '',
      type: 'RETAIL',
    });
  };

  return (
    <Box sx={{ padding: 0, flex: 1 }}>
      {SnackbarComponent}
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
        <Typography variant="subtitle1">Full Name</Typography>
        <TextField
          name="fullName"
          value={formData.fullName}
          onChange={handleChange}
          required
          variant="outlined"
        />

        <Typography variant="subtitle1">Phone</Typography>

        <TextField
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          inputProps={{ maxLength: 10, pattern: '[0-9]*' }}
          required
          variant="outlined"
        />

        <Typography variant="subtitle1">Email</Typography>
        <TextField
          name="email"
          value={formData.email}
          onChange={handleChange}
          variant="outlined"
        />

        <FormLabel component="legend" sx={{ mt: 2 }}>
          Customer Type
        </FormLabel>
        <RadioGroup
          name="type"
          value={formData.type}
          onChange={handleChange}
          row
        >
          <FormControlLabel value="RETAIL" control={<Radio />} label="Retail" />
          <FormControlLabel value="HNI" control={<Radio />} label="HNI" />
          <FormControlLabel value="SME" control={<Radio />} label="SME" />
          <FormControlLabel
            value="LARGE_SCALE"
            control={<Radio />}
            label="Large Scale"
          />
        </RadioGroup>

        <Box sx={{ display: 'flex', gap: 2, mt: 5 }}>
          <Button type="button" variant="outlined" onClick={handleReset}>
            Reset
          </Button>
          <Button onClick={handleSubmit} variant="contained" color="primary">
            Save
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default CreateUserComp;
