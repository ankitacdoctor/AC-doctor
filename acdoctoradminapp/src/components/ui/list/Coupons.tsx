import React, { useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  Button,
} from '@mui/material';
import { formatDateAndTime, lockWidth } from '../../../utils/helper';
import { ICoupon } from '../../../utils/entities/interface';
import { useNavigate } from 'react-router-dom';
import { SkeletonRows } from '../../skeletons/list';
import { ToggleCouponStatus } from '../../../services/coupen';
import { ModalConfirmation } from '../../molecules/ModalConfirmation';
import { ListTable } from '../../molecules/ListTable';

export const CouponList = ({
  coupons,
  onUpdate,
  isLoading,
  headerCells,
}: {
  coupons: ICoupon[];
  onUpdate: () => void;
  isLoading: boolean;
  headerCells: [string, number][];
}) => {
  const [open, setOpenModal] = useState(false);
  const [selectedCoupon, setSelectedCoupon] = useState<ICoupon | null>(null);

  const handleOpen = (coupon: ICoupon) => {
    setSelectedCoupon(coupon);
    setOpenModal(true);
  };

  const handleClose = () => {
    setOpenModal(false);
    setSelectedCoupon(null);
  };

  const handleConfirm = async () => {
    if (selectedCoupon) {
      try {
        await ToggleCouponStatus(selectedCoupon._id);
        onUpdate();
        handleClose();
      } catch (error) {
        alert(
          error instanceof Error ? error.message : 'Failed to update status'
        );
      }
    }
  };

  const handleOpenModal = (coupon: ICoupon) => {
    setSelectedCoupon(coupon);
    setOpenModal(true);
  };

  return (
    <>
      <ListTable
        headerCells={headerCells}
        rows={coupons}
        isLoading={isLoading}
        renderCell={(coupon: ICoupon, colIndex: number) => {
          switch (colIndex) {
            case 0:
              return coupon.couponCode || 'N/A';
            case 1:
              return coupon.name;
            case 2:
              return coupon.discount + '%' || 'N/A';
            case 3:
              return formatDateAndTime(coupon.expiryDate);
            case 4:
              return formatDateAndTime(coupon.updatedAt);
            case 5:
              return (
                <Button
                  variant="outlined"
                  size="small"
                  color={coupon.isActive ? 'error' : 'success'}
                  onClick={() => handleOpenModal(coupon)}
                  sx={{
                    textTransform: 'none',
                    fontSize: '0.8rem',
                    borderRadius: '8px',
                  }}
                >
                  {coupon.isActive ? 'Disable' : 'Enable'}
                </Button>
              );
            default:
              return null;
          }
        }}
      />
    </>
  );
};
