import { Avatar } from '@mui/material';

export const SquareProfileImage = ({ imageUrl, size = 40 }: any) => {
  return (
    <Avatar
      src={imageUrl}
      sx={{
        width: size,
        height: size,
        margin: 'auto',
        borderRadius: 0, // Removes the circular effect
      }}
    />
  );
};
