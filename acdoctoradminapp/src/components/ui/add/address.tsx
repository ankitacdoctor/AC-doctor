import React, { useState, ChangeEvent, FormEvent } from 'react';
import {
  TextField,
  Button,
  Grid,
  Box,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from '@mui/material';

import { AddOrEditUserAddress } from '../../../services/users';
import useSnackbar from '../../../hooks/useSnackbar';

interface AddressFormProps {
  userId: string;
  onSave: (address: AddressData) => void;
  onClose: () => void;
}
// Home, Office, Factory, Shop, Other
interface AddressData {
  userId: string;
  houseNumber: string;
  street: string;
  state: string;
  city: string;
  zipCode: string;
  addressId: string;
  saveAs: 'HOME' | 'FRIEND' | 'OTHER' | 'WORK';
  landmark: string;
}

export const AddressForm: React.FC<AddressFormProps> = ({
  userId,
  onSave,
  onClose,
}) => {
  const { showSnackbar, SnackbarComponent } = useSnackbar();
  const [address, setAddress] = useState<AddressData>({
    userId: userId,
    houseNumber: '',
    street: '',
    state: '',
    city: '',
    zipCode: '',
    addressId: '',
    saveAs: 'HOME', // Default value
    landmark: '', // Default value
  });

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setAddress((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      if (
        !address.city ||
        !address.houseNumber ||
        !address.state ||
        !address.street ||
        !address.zipCode ||
        !address.saveAs ||
        !address.landmark
      ) {
        showSnackbar('All Fields Are Requireds', 'error');
        return;
      }

      if (!address.userId) {
        showSnackbar('User Not Defined', 'error');
        return;
      }
      console.log('address', address);
      const { status } = await AddOrEditUserAddress(address);
      if (status == 201) {
        showSnackbar('User Address Added Success', 'success');
        setTimeout(() => {
          onSave(address);
          handleReset();
          onClose();
        }, 1000);
      }
      // Close the form if onClose callback is provided
    } catch (error) {
      showSnackbar('Failed To Create User Address', 'error');
    }
  };

  const handleSaveAsChange = (e: any) => {
    setAddress((prev) => ({
      ...prev,
      saveAs: e.target.value as 'HOME' | 'FRIEND' | 'OTHER' | 'WORK',
    }));
  };

  const handleReset = () => {
    setAddress({
      userId: userId,
      houseNumber: '',
      street: '',
      state: '',
      city: '',
      zipCode: '',
      addressId: '',
      saveAs: 'HOME', // Reset to default
      landmark: '', // Reset to default
    });
  };

  return (
    <Box maxWidth="xs" flex={1}>
      {SnackbarComponent}
      <Box>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <TextField
              variant="outlined"
              fullWidth
              label="House Number"
              name="houseNumber"
              value={address.houseNumber}
              onChange={handleChange}
              required
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              variant="outlined"
              fullWidth
              label="Street"
              name="street"
              value={address.street}
              onChange={handleChange}
              required
            />
          </Grid>

          <Grid item xs={12}>
            <TextField
              variant="outlined"
              fullWidth
              label="City"
              name="city"
              value={address.city}
              onChange={handleChange}
              required
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              variant="outlined"
              fullWidth
              label="Landmark"
              name="landmark"
              value={address.landmark}
              onChange={handleChange}
              required
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              variant="outlined"
              fullWidth
              label="State"
              name="state"
              value={address.state}
              onChange={handleChange}
              required
            />
          </Grid>
          <Grid item xs={12}>
            <FormControl fullWidth>
              <InputLabel>Save As</InputLabel>
              <Select
                value={address.saveAs}
                onChange={handleSaveAsChange}
                label="Save As"
                name="saveAs"
                required
              >
                <MenuItem value="Home">Home</MenuItem>
                <MenuItem value="Office">Office</MenuItem>
                <MenuItem value="Factory">Factory</MenuItem>
                <MenuItem value="Shop">Shop</MenuItem>
                <MenuItem value="FRIEND">Friend</MenuItem>
                <MenuItem value="Other">Other</MenuItem>
              </Select>
            </FormControl>
          </Grid>

          <Grid item xs={12}>
            <TextField
              variant="outlined"
              fullWidth
              label="Zip Code"
              name="zipCode"
              value={address.zipCode}
              onChange={handleChange}
              required
            />
          </Grid>
          <Grid item xs={12} container spacing={2}>
            <Grid item xs={6}>
              <Button
                onClick={handleSubmit}
                fullWidth
                variant="contained"
                color="primary"
              >
                Add
              </Button>
            </Grid>
            <Grid item xs={6}>
              <Button
                fullWidth
                variant="outlined"
                color="secondary"
                onClick={handleReset}
              >
                Reset
              </Button>
            </Grid>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
};
