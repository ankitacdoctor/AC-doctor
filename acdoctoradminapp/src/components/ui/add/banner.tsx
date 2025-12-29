import React, { useState, ChangeEvent } from 'react';
import { Box, Button, TextField, Typography } from '@mui/material';
import { ImageUpload } from '../../atoms/UploadImage';
import { RadioButtonGroup } from '../../molecules/RadioGroup';
import useSnackbar from '../../../hooks/useSnackbar';
import { editBanner, saveBanner } from '../../../services/banner';

export interface AddEditBannerProps {
  destination: 'AD' | 'COUPON';
  imageUrl: string | null;
  position: number;
  data: string;
}
export const AddHomeBanner = ({ onSaved, onClose, initialData }: any) => {
  const { showSnackbar, SnackbarComponent } = useSnackbar();
  const [isLoading, setIsLoading] = useState(false);
  const [banner, setBanner] = useState<AddEditBannerProps>({
    position: initialData?.position || 0,
    imageUrl: initialData?.imageUrl || null,
    destination: initialData?.destination || 'AD',
    data: initialData?.data || '',
  });

  const isEditMode = Boolean(initialData);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setBanner((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleReset = () => {
    setBanner({
      position: 0,
      imageUrl: '',
      destination: 'AD',
      data: '',
    });
  };
  const handleImageChange = (url: string) => {
    setBanner({ ...banner, imageUrl: url });
  };
  const handleRemoveImage = () => {
    setBanner({ ...banner, imageUrl: null });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    try {
      if (
        !banner.position ||
        !banner.data ||
        !banner.destination ||
        !banner.imageUrl
      ) {
        showSnackbar('Provide Required Details', 'warning');
        return;
      }
      setIsLoading(true);

      const status =
        isEditMode && initialData && initialData?._id
          ? await editBanner({
              destination: banner.destination,
              position: banner.position,
              id: initialData?._id,
              imageUrl: banner.imageUrl,
              data: banner.data,
            })
          : await saveBanner({
              destination: banner.destination,
              position: banner.position,
              data: banner.data,
              imageUrl: banner.imageUrl,
            });

      if (status == 200 && isEditMode) {
        await showSnackbar('Banner Updated successfully!', 'success');
      } else {
        await showSnackbar('Banner created successfully!', 'success');
      }
      setIsLoading(false);
      console.log('REACH TILL HERE');
      setTimeout(() => {
        console.log('REACH AT THAT');
        onClose();
        if (onSaved) {
          onSaved();
        }
      }, 800);
    } catch (error: any) {
      setIsLoading(false);
      showSnackbar(`Error: ${error.message}`, 'error');
    }
  };

  return (
    <>
      <Box flex={1}>
        <Box>
          <ImageUpload
            imageUrl={banner.imageUrl}
            onChange={handleImageChange}
            onRemove={handleRemoveImage}
            uploadLabel={'Upload Home screen Banner'}
            fileId={'upload-homescreen'}
            type="banner"
            setLoader={setIsLoading}
            disabled={false}
            folderType={7}
          />
        </Box>

        <Typography mt={2}>Information:</Typography>
        <TextField
          onChange={handleChange}
          sx={{ mb: 2, mt: 1 }}
          multiline
          rows={5}
          fullWidth
          name="data"
          value={banner.data}
        />
        <RadioButtonGroup
          label="Type of Banner"
          name="destination"
          value={banner.destination}
          options={['AD', 'COUPON']}
          onChange={handleChange}
        />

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
      </Box>{' '}
      {SnackbarComponent}
    </>
  );
};
