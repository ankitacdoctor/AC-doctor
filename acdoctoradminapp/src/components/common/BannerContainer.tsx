import React, { useState } from 'react';
import { Typography, CardMedia, Card, IconButton } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import { styled } from '@mui/material/styles';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';

const Gallery = styled('div')({
  display: 'flex',
  flexWrap: 'wrap',
  gap: '10px',
  marginBottom: '20px',
});

const GalleryItem = styled(Card)({
  width: '100px',
  height: '100px',
  position: 'relative',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
});

const RemoveButton = styled(IconButton)({
  position: 'absolute',
  top: '5px',
  right: '5px',
  backgroundColor: 'rgba(255, 255, 255, 0.7)',
});

const AddBannerInput = styled('input')({
  display: 'none',
});

export const BannerGallery = () => {
  const [banners, setBanners] = useState<string[]>([]);

  const handleAddBanner = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      const file = event.target.files[0];
      const reader = new FileReader();

      reader.onloadend = () => {
        setBanners((prevBanners) => [...prevBanners, reader.result as string]);
      };

      reader.readAsDataURL(file);
    }
  };

  const handleRemoveBanner = (index: number) => {
    setBanners((prevBanners) => prevBanners.filter((_, i) => i !== index));
  };

  return (
    <>
      <Typography variant="h6" gutterBottom>
        Banners
      </Typography>
      <Gallery>
        {banners.map((banner, index) => (
          <GalleryItem key={index}>
            {banner ? (
              <CardMedia
                component="img"
                src={banner}
                alt={`Banner ${index + 1}`}
                sx={{ width: '100%', height: '100%' }}
              />
            ) : (
              <CloudUploadIcon />
            )}
            <RemoveButton
              onClick={() => handleRemoveBanner(index)}
              sx={{ width: 25, height: 25 }}
              color="error"
            >
              <DeleteIcon sx={{ width: 15, height: 15 }} />
            </RemoveButton>
          </GalleryItem>
        ))}
        <label htmlFor="add-banner-input">
          <AddBannerInput
            id="add-banner-input"
            type="file"
            accept="image/jpeg, image/jpg"
            onChange={handleAddBanner}
          />
          <GalleryItem sx={{ cursor: 'pointer', border: '1px dashed #ccc' }}>
            <AddIcon />
          </GalleryItem>
        </label>
      </Gallery>
    </>
  );
};
