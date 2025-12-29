import React, { useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  Button,
  IconButton,
} from '@mui/material';
import AttachFileIcon from '@mui/icons-material/AttachFile';
import {
  IAMCRequest,
  IFreeConsultancyRequest,
  ITechnician,
} from '../../../utils/entities/interface';
import {
  capitalizeWords,
  formatDateAndTime,
  lockWidth,
} from '../../../utils/helper';
import { useNavigate } from 'react-router-dom';
import { Visibility } from '@mui/icons-material';

import { ToggleTechnicianStatus } from '../../../services/technician';
import { SkeletonRows } from '../../skeletons/list';
import { SquareProfileImage } from '../../atoms/Avatar';
import { DialogBoxComp } from '../../atoms/DialogBox';

export const ConsultancyRequests = ({
  requests,
  isLoading,
  onUpdate,
}: {
  requests: IFreeConsultancyRequest[];
  isLoading: boolean;
  onUpdate: () => void;
}) => {
  const [open, setOpen] = useState<boolean>(false);
  const navigate = useNavigate();
  const [selectedTechnician, setSelectedTechnician] =
    useState<ITechnician | null>(null);

  const handleOpen = (technician: ITechnician) => {
    setSelectedTechnician(technician);
    setOpen(true);
  };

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
  const handleIconClick = (url: string) => {
    // replace with your desired URL
    window.open(url, '_blank');
  };

  return (
    <TableContainer sx={{ scrollbarWidth: 'none', marginTop: 0 }}>
      <Table>
        <TableBody>
          {isLoading && <SkeletonRows />}
          {!isLoading &&
            requests.map((request) => (
              <TableRow key={request._id}>
                <TableCell sx={{ ...lockWidth(80), textAlign: 'center' }}>
                  {request?.consultancyId}
                </TableCell>
                <TableCell
                  sx={{
                    ...lockWidth(60),
                    // border: '1px solid white',
                    textAlign: 'center',
                  }}
                >
                  {capitalizeWords(request?.place) || 'N/A'}
                </TableCell>
                <TableCell
                  sx={{
                    ...lockWidth(60),
                    textAlign: 'center',
                    // border: '1px solid white',
                  }}
                >
                  {request?.brand?.name || request?.brandData?.name || 'N/A'}
                </TableCell>
                <TableCell
                  sx={{
                    ...lockWidth(80),
                    textAlign: 'center',
                    // border: '1px solid white',
                  }}
                >
                  {capitalizeWords(request.userDetails.name) || 'N/A'}
                </TableCell>
                <TableCell
                  sx={{
                    ...lockWidth(80),
                    textAlign: 'center',
                    // border: '1px solid white',
                  }}
                >
                  +91-
                  {capitalizeWords(request?.userDetails.phoneNumber).slice(
                    0,
                    10
                  )}
                </TableCell>
                <TableCell
                  sx={{
                    ...lockWidth(50),
                    textAlign: 'center',
                  }}
                >
                  <IconButton
                    onClick={() => handleIconClick(request.documentURL)}
                  >
                    <AttachFileIcon />
                  </IconButton>
                </TableCell>
                <TableCell
                  sx={{
                    ...lockWidth(100),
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
