import React, { useState } from 'react';
import {
  TextField,
  Button,
  Box,
  Typography,
  RadioGroup,
  FormControlLabel,
  Radio,
} from '@mui/material';
import useSnackbar from '../../../hooks/useSnackbar';
import { CreateErrorCode, UpdateErrorCode } from '../../../services/brands';

const CreateErrorCodeComp = ({
  onSaved,
  handleDrawerClose,
  brandId,
  initialData,
}: any) => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [formData, setFormData] = useState({
    acType: initialData?.acType || '',
    models: initialData?.models || '',
    code: initialData?.code || '',
    solution: initialData?.solution?.join(', ') || '',
    errorDescription: initialData?.description || '',
    inverterType: initialData?.category || 'INVERTOR',
  });
  // Use custom hook for Snackbar
  const { showSnackbar, SnackbarComponent } = useSnackbar();
  const isEditMode = Boolean(initialData);

  console.log('initialData', initialData);
  const handleChange = (e: any) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const payload = {
        acType: formData.acType,
        models: formData.models,
        code: formData.code,
        brandId,
        description: formData.errorDescription,
        category: formData.inverterType,
        solution: formData?.solution
          ?.split(',')
          .map((item: any) => item.trim()),
      };

      const status =
        isEditMode && initialData && initialData?._id
          ? await UpdateErrorCode({
              errorCodeId: initialData._id as string,
              acType: payload.acType,
              models: payload.models,
              code: payload.code,
              brandId: payload.brandId,
              solution: payload.solution,
              category: payload.category,
              description: payload.description,
            }) // Assume `UpdateErrorCode` is defined
          : await CreateErrorCode(payload);
      setIsLoading(false);
      if (status === 200) {
        showSnackbar(
          isEditMode
            ? 'Error code updated successfully!'
            : 'Error code created successfully!',
          'success'
        );

        setTimeout(() => {
          handleDrawerClose();
          if (onSaved) onSaved(formData);
        }, 1500);
      } else {
        showSnackbar('Error: Failed to save error code', 'error');
      }
    } catch (error: any) {
      showSnackbar(`Error: ${error.message}`, 'error');
    }
  };

  const handleReset = () => {
    setFormData({
      acType: '',
      models: '',
      code: '',
      solution: '',
      errorDescription: '',
      inverterType: 'INVERTOR',
    });
  };

  return (
    <Box sx={{ padding: 0, flex: 1 }}>
      {SnackbarComponent}
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Box sx={{ flex: 1 }}>
            <Typography variant="subtitle1">AC Type</Typography>
            <TextField
              name="acType"
              value={formData.acType}
              onChange={handleChange}
              required
              variant="outlined"
              fullWidth
            />
          </Box>
          <Box sx={{ flex: 1 }}>
            <Typography variant="subtitle1">Error Code</Typography>
            <TextField
              name="code"
              value={formData.code}
              onChange={handleChange}
              required
              variant="outlined"
              fullWidth
            />
          </Box>
        </Box>

        <Typography variant="subtitle1">Models</Typography>
        <TextField
          name="models"
          value={formData.models}
          onChange={handleChange}
          required
          variant="outlined"
        />
        <Typography variant="subtitle1">
          Troubleshooting (comma-separated)
        </Typography>
        <TextField
          name="solution"
          value={formData.solution}
          onChange={handleChange}
          multiline
          rows={3}
          required
          variant="outlined"
        />
        <Typography variant="subtitle1">Error Description</Typography>
        <TextField
          name="errorDescription"
          value={formData.errorDescription}
          onChange={handleChange}
          // multiline
          // rows={2}
          required
          variant="outlined"
        />
        <Typography variant="subtitle1">Inverter Type</Typography>
        <RadioGroup
          row
          name="inverterType"
          value={formData.inverterType}
          onChange={handleChange}
        >
          <FormControlLabel
            value="INVERTOR"
            control={<Radio />}
            label="INVERTER"
          />
          <FormControlLabel
            value="NON_INVERTOR"
            control={<Radio />}
            label="NON INVERTER"
          />
        </RadioGroup>
        <Box sx={{ display: 'flex', gap: 2, mt: 5 }}>
          <Button
            disabled={isLoading}
            type="button"
            variant="outlined"
            onClick={handleReset}
          >
            Reset
          </Button>
          <Button
            disabled={isLoading}
            onClick={handleSubmit}
            variant="contained"
            color="primary"
          >
            Save
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export { CreateErrorCodeComp };
