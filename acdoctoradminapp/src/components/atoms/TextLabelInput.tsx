import { TextField, Typography } from '@mui/material';

export const TextLabelInput = ({ titile, state, setState }: any) => {
  return (
    <>
      <TextField
        fullWidth
        label={titile}
        value={state}
        onChange={(e) => setState(e.target.value)}
        margin="normal"
        variant="outlined"
      />
    </>
  );
};
