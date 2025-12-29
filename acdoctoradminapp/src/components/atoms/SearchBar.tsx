import { Search } from '@mui/icons-material';
import { TextField, InputAdornment } from '@mui/material';
import React, { useState } from 'react';

interface SearchBarProps {
  onSearch?: (search: string) => void;
}

export const SearchBar = ({ onSearch }: SearchBarProps) => {
  const [search, setSearch] = useState('');

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newSearch = event.target.value;
    setSearch(newSearch);
    if (onSearch) {
      onSearch(newSearch); // Call the search handler on input change
    }
  };

  return (
    <TextField
      fullWidth
      variant="outlined"
      label="Search..."
      value={search}
      onChange={handleInputChange}
      InputProps={{
        endAdornment: (
          <InputAdornment position="end">
            <Search />
          </InputAdornment>
        ),
      }}
      sx={{ flex: 1 }}
    />
  );
};
