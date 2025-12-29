import React, { useState } from 'react';
import { Select, MenuItem, InputLabel, FormControl } from '@mui/material';
import { getEnumValue } from '../../utils/helper';

interface DropdownProps {
  value?: string;
  setState: React.Dispatch<React.SetStateAction<string>>;
  options: string[];
}

export const DropdownMenu = ({ value, setState, options }: DropdownProps) => {
  function handleSelect(e: any) {
    setState(e.target.value);
  }

  return (
    <>
      <FormControl fullWidth margin="normal" variant="outlined">
        <InputLabel>Type of Service</InputLabel>
        <Select value={value} onChange={handleSelect} label="Type of Service">
          <MenuItem value="">
            <em>None</em>
          </MenuItem>
          {options.map((val, index) => {
            return (
              <MenuItem key={index} value={val}>
                {getEnumValue(val)}
              </MenuItem>
            );
          })}
        </Select>
      </FormControl>
    </>
  );
};
