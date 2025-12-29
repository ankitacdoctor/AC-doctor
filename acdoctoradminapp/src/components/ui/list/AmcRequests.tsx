import React, { useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
} from '@mui/material';
import { IAMCRequest, ITechnician } from '../../../utils/entities/interface';
import {
  capitalizeWords,
  formatDateAndTime,
  lockWidth,
} from '../../../utils/helper';
import { useNavigate } from 'react-router-dom';
import { ToggleTechnicianStatus } from '../../../services/technician';
import { SkeletonRows } from '../../skeletons/list';
import { DialogBoxComp } from '../../atoms/DialogBox';

export const AmcRequests = ({
  requests,
  isLoading,
  onUpdate,
}: {
  requests: IAMCRequest[];
  isLoading: boolean;
  onUpdate: () => void;
}) => {
  const [open, setOpen] = useState<boolean>(false);

  const [selectedTechnician, setSelectedTechnician] =
    useState<ITechnician | null>(null);

  const handleClose = () => {
    setOpen(false);
    setSelectedTechnician(null);
  };

  const handleConfirm = async () => {
    if (selectedTechnician) {
      try {
        await ToggleTechnicianStatus(selectedTechnician._id);
        onUpdate();
        handleClose();
      } catch (error) {
        alert(
          error instanceof Error ? error.message : 'Failed to update status'
        );
      }
    }
  };

  return (
    <TableContainer sx={{ scrollbarWidth: 'none', marginTop: 0 }}>
      <Table>
        <TableBody>
          {isLoading && <SkeletonRows />}
          {!isLoading &&
            requests.map((request) => (
              <TableRow key={request._id}>
                <TableCell sx={{ ...lockWidth(40), textAlign: 'center' }}>
                  {request.leadId}
                </TableCell>
                <TableCell
                  sx={{
                    ...lockWidth(40),
                    // border: '1px solid white',
                    textAlign: 'center',
                  }}
                >
                  {capitalizeWords(request?.userDetails?.name) || 'N/A'}
                </TableCell>
                <TableCell
                  sx={{
                    ...lockWidth(40),
                    textAlign: 'center',
                    // border: '1px solid white',
                  }}
                >
                  +91-
                  {request?.userDetails?.phoneNumber || 'N/A'}
                </TableCell>
                <TableCell
                  sx={{
                    ...lockWidth(100),
                    textAlign: 'center',
                    // border: '1px solid white',
                  }}
                >
                  {capitalizeWords(request.comment)}
                </TableCell>
                <TableCell
                  sx={{
                    ...lockWidth(50),
                    textAlign: 'center',
                    // border: '1px solid white',
                  }}
                >
                  {formatDateAndTime(request?.updatedAt) || 'N/A'}
                </TableCell>
                <TableCell
                  sx={{
                    ...lockWidth(50),
                    textAlign: 'center',
                    // border: '1px solid white',
                  }}
                >
                  {formatDateAndTime(request?.createdAt) || 'N/A'}
                </TableCell>
              </TableRow>
            ))}
        </TableBody>
      </Table>
      <DialogBoxComp
        open={open}
        title={
          selectedTechnician?.active
            ? 'Disable Technician'
            : 'Enable Technician'
        }
        content={`Are you sure you want to ${
          selectedTechnician?.active ? 'disable' : 'enable'
        } this technician?`}
        handleClose={handleClose}
        handleConfirm={handleConfirm}
      />
    </TableContainer>
  );
};
