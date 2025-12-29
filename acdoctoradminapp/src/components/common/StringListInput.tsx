import React, { useState, useEffect } from 'react';
import { Box, IconButton, TextField, Typography } from '@mui/material';
import { Add, Delete } from '@mui/icons-material';

interface StringListInputProps {
  title: string;
  items: string[];
  setItems: React.Dispatch<React.SetStateAction<string[]>>;
}

export const StringListInput: React.FC<StringListInputProps> = ({
  title,
  items,
  setItems,
}) => {
  const handleAddItem = () => {
    if (items[items.length - 1]?.trim() !== '') {
      setItems([...items, '']);
    }
  };

  const handleDeleteItem = (index: number) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const handleChange = (index: number, text: string) => {
    const newText = text ? text?.trim() : ''; // Ensure it's never undefined or null
    setItems(items.map((item, i) => (i === index ? newText : item)));
  };

  return (
    <Box>
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        mb={2}
      >
        <Typography variant="h6">{title}</Typography>
        <IconButton
          color="primary"
          onClick={handleAddItem}
          disabled={items[items.length - 1]?.trim() === ''} // Disable if last input is blank
        >
          <Add />
        </IconButton>
      </Box>
      <Box>
        {items.map((item, index) => (
          <Box key={index} display="flex" alignItems="center" mb={2}>
            <TextField
              fullWidth
              variant="outlined"
              placeholder="Enter text"
              value={item}
              onChange={(e) => handleChange(index, e.target.value)}
              InputProps={{
                endAdornment: (
                  <IconButton
                    color="error"
                    onClick={() => handleDeleteItem(index)}
                  >
                    <Delete />
                  </IconButton>
                ),
              }}
              sx={{ flex: 1 }}
            />
          </Box>
        ))}
      </Box>
    </Box>
  );
};
