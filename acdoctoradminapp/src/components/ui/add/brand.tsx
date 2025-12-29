import React, { useState } from 'react';
import { TextField, Button, Box, Typography } from '@mui/material';
import { CreateUser } from '../../../services/users';
import useSnackbar from '../../../hooks/useSnackbar';
import { AddBrandService } from '../../../services/brands';
// Import the useSnackbar hook

const AddBrand = ({ onSaved, handleDrawerClose }: any) => {
  const [formData, setFormData] = useState({
    brandname: '',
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
      if (!formData.brandname) return;
      const status = await AddBrandService({ name: formData.brandname });

      if (status === 200) {
        await showSnackbar('Brand created successfully!', 'success');

        setTimeout(() => {
          handleDrawerClose();
          if (onSaved) {
            onSaved(formData); // Trigger the onSaved callback with formData
          }
        }, 1500);
      } else {
        showSnackbar('Error: Failed to create brand', 'error');
      }
    } catch (error: any) {
      showSnackbar(`Error: ${error.message}`, 'error');
    }
  };

  const handleReset = () => {
    setFormData({
      brandname: '',
    });
  };

  return (
    <Box sx={{ padding: 0, flex: 1 }}>
      {SnackbarComponent}
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
        <Typography variant="subtitle1">Brand Name</Typography>
        <TextField
          name="brandname"
          value={formData.brandname}
          onChange={handleChange}
          required
          variant="outlined"
        />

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

export default AddBrand;
