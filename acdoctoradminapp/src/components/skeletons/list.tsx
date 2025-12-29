import { Skeleton, TableCell, TableRow } from '@mui/material';
import { lockWidth } from '../../utils/helper';

export const SkeletonRows = () => {
  const skeletonArray = Array.from(new Array(5));
  return (
    <>
      {skeletonArray.map((_, index) => (
        <TableRow key={index}>
          <TableCell sx={lockWidth(100)}>
            <Skeleton variant="text" />
          </TableCell>
          <TableCell sx={{ ...lockWidth(150), textAlign: 'center' }}>
            <Skeleton variant="text" />
          </TableCell>
          <TableCell sx={{ ...lockWidth(100), textAlign: 'center' }}>
            <Skeleton variant="text" />
          </TableCell>
          <TableCell sx={{ ...lockWidth(150), textAlign: 'center' }}>
            <Skeleton variant="text" />
          </TableCell>
          <TableCell sx={{ ...lockWidth(100), textAlign: 'center' }}>
            <Skeleton variant="text" />
          </TableCell>
          <TableCell sx={{ ...lockWidth(50), textAlign: 'center' }}>
            <Skeleton variant="circular" width={24} height={24} />
          </TableCell>
        </TableRow>
      ))}
    </>
  );
};
