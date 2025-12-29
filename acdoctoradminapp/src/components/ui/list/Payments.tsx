import React from 'react';
import { Typography } from '@mui/material';
import { IBooking } from '../../../utils/entities/interface';
import { CurrencyRupee, RemoveRedEyeOutlined } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { ListTable } from '../../molecules/ListTable';
import { on } from 'events';

export const PaymentsList = ({
  Bookings,
  onManageClick,
  isLoading,
  headerCells,
  onlyview,
}: {
  Bookings: IBooking[];
  onManageClick: (id: string | number) => void;
  headerCells: [string, number][];
  isLoading: boolean;
  onlyview?: boolean;
}) => {
  const navigate = useNavigate();

  const actions = [
    {
      icon: <RemoveRedEyeOutlined />,
      onClick: (booking: IBooking) => navigate(`/payments/${booking._id}`),
    },
  ];

  console.log('actions', actions);
  return (
    <>
      <ListTable
        headerCells={headerCells}
        rows={Bookings}
        isLoading={isLoading}
        actions={actions}
        renderCell={(booking: IBooking, colIndex: number) => {
          switch (colIndex) {
            case 0:
              return booking.bookingId || 'N/A';
            case 1:
              // technicianName might be a string or object
              return typeof booking.technicianName === 'object'
                ? booking.technicianName?.name || 'N/A'
                : booking.technicianName || 'N/A';
            case 2:
              return booking?.technician?.phoneNumber || 'N/A';
            case 3:
              return booking.user.name || 'N/A';
            case 4:
              return '+91 ' + booking.user.phoneNumber || 'N/A';

            case 5:
              return (
                <Typography
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <CurrencyRupee sx={{ fontSize: 13, marginRight: 0.5 }} />
                  {booking.amount}
                </Typography>
              );

            default:
              return null;
          }
        }}
      />
    </>
  );
};
