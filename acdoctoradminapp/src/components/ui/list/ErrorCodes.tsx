import React, { useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  IconButton,
  Typography,
} from '@mui/material';
import { BorderColorOutlined, Edit } from '@mui/icons-material';
import {
  capitalizeWords,
  getStatusLabel,
  lockWidth,
} from '../../../utils/helper';
import { ErrorCode } from '../../../utils/entities/interface';
import { SkeletonRows } from '../../skeletons/list';
import SideDrawer from '../../atoms/Drawer';
import { CreateErrorCodeComp } from '../add/errorcode';
import { AddEditErrorcodeModal } from '../add/errorcodeModal';
import { ListTable } from '../../molecules/ListTable';

export const ErrorCodeList = ({
  ErrorCodes,
  onUpdate,
  isLoading,
  brand,
  headerCells,
}: {
  ErrorCodes: ErrorCode[];
  onUpdate: () => void;
  isLoading: boolean;
  brand: any;
  headerCells: [string, number][];
}) => {
  const [isDrawerOpen, setDrawerOpen] = useState(false);
  const [selectedErrorCode, setSelectedErrorCode] = useState<ErrorCode | null>(
    null
  );

  const handleEdit = (error: ErrorCode) => {
    setSelectedErrorCode(error);
    setDrawerOpen(true);
  };

  const handleDrawerClose = () => {
    setDrawerOpen(false);
    setSelectedErrorCode(null);
  };

  const actions = [
    {
      icon: <BorderColorOutlined />,
      onClick: (errorcode: ErrorCode) =>
        window.open(`/bookings/edit/${errorcode._id}`, '_self'),
    },
  ].filter(Boolean) as any[];

  return (
    <>
      <ListTable
        headerCells={headerCells}
        rows={ErrorCodes}
        isLoading={isLoading}
        actions={actions}
        renderCell={(errorcode: ErrorCode, colIndex: number) => {
          switch (colIndex) {
            case 0:
              return capitalizeWords(errorcode.acType) || 'N/A';
            case 1:
              return (
                capitalizeWords(getStatusLabel(errorcode.category)) || 'N/A'
              );
            case 2:
              return capitalizeWords(errorcode.models) || 'N/A';
            case 3:
              return errorcode.code.toUpperCase() || 'N/A';
            case 4:
              return capitalizeWords(errorcode.description) || 'N/A';
            case 5:
              return Array.isArray(errorcode.solution) &&
                errorcode.solution.length > 0 &&
                errorcode.solution[0] ? (
                errorcode.solution.map((sol, idx) => (
                  <Typography variant="body2" color="textSecondary" key={idx}>
                    {capitalizeWords(sol)}
                  </Typography>
                ))
              ) : (
                <Typography variant="body2" color="textSecondary">
                  {'N/A'}
                </Typography>
              );
            default:
              return null;
          }
        }}
      />

      <AddEditErrorcodeModal
        open={isDrawerOpen}
        brandId={brand.brandId}
        onClose={handleDrawerClose}
        errorcode={selectedErrorCode}
        onSaved={() => {
          handleDrawerClose();
          onUpdate();
        }}
      />
    </>
  );
};
