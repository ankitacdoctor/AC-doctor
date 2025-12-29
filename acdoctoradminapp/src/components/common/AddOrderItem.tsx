import { Add, Delete, Close } from '@mui/icons-material';
import {
  IconButton,
  TextField,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Box,
  Grid,
  Typography,
  Divider,
  Button,
} from '@mui/material';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { IBooking, OrderItem } from '../../utils/entities/interface';
import {
  IconPrimaryButton,
  PrimaryButton,
  SecondaryButton,
} from '../../components/atoms/Button';
import useSnackbar from '../../hooks/useSnackbar';
import { capitalizeWords, formatDate } from '../../utils/helper';

interface AddOrderItemsProps {
  open: boolean;
  onClose: () => void;
  orderItems: OrderItem[];
  onReload: () => void;
  booking: IBooking | null;
}

export const AddOrderItems = ({
  open,
  onClose,
  orderItems,
  onReload,
  booking,
}: AddOrderItemsProps) => {
  const { SnackbarComponent, showSnackbar, resetSnackbar } = useSnackbar();
  const [items, setItems] = useState<OrderItem[]>([]);
  const [originalItems, setOriginalItems] = useState<OrderItem[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [isDirty, setIsDirty] = useState<boolean>(false);

  useEffect(() => {
    if (Array.isArray(orderItems)) {
      setItems([...orderItems]);
      setOriginalItems(orderItems.map((item) => ({ ...item }))); // Deep copy each object
    }
  }, [orderItems]);

  const handleItemChange = <K extends keyof OrderItem>(
    index: number,
    field: K,
    value: OrderItem[K]
  ) => {
    const newItems = [...items];
    newItems[index] = { ...newItems[index], [field]: value };
    setItems(newItems);
    checkIfDirty(newItems);
  };

  const handleAddItem = () => {
    const newItem = { item: '', quantity: '1', price: 0, _id: '' };
    const updatedItems = [...items, newItem];
    setItems(updatedItems);
    checkIfDirty(updatedItems);
  };

  const handleRemoveItem = (index: number) => {
    const updatedItems = items.filter((_, i) => i !== index);
    setItems(updatedItems);
    checkIfDirty(updatedItems);
  };

  const handleSaveItems = async () => {
    setLoading(true);
    try {
      const bookingId = booking ? booking._id : '';
      const response = await axios.post(
        `${process.env.REACT_APP_SERVER_API_BASE_URL}/api/v1/admin/booking/order-items/add-edit`,
        { bookingId, isUpdating: 1, orderItem: items }
      );
      if (response.status === 200) {
        showSnackbar('Items saved successfully', 'success');
        setTimeout(() => {
          onReload();
          setOriginalItems(items);
          setIsDirty(false);
          onClose();
          resetSnackbar();
        }, 500);
      } else {
        showSnackbar('Failed to save the items', 'error');
        resetSnackbar();
      }
    } catch (error) {
      console.error('Error saving order items:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleResetItems = () => {
    setItems(originalItems);
    setIsDirty(false);
  };

  const checkIfDirty = (newItems: OrderItem[]) => {
    const isChanged = newItems.some((item, index) => {
      return (
        item.item !== originalItems[index]?.item ||
        item.quantity !== originalItems[index]?.quantity ||
        item.price !== originalItems[index]?.price
      );
    });
    setIsDirty(isChanged);
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="md"
      sx={{ borderRadius: 10, overflow: 'hidden' }} // Ensuring rounded corners
      PaperProps={{
        sx: {
          borderRadius: 10,
          overflow: 'hidden', // Ensures the background doesn't leak
        },
      }}
    >
      {' '}
      <Box
        sx={{
          border: '1px solid #E31E25', // Add border here
          borderRadius: 10,
          overflow: 'hidden', // Prevent border from affecting layout
        }}
      >
        {SnackbarComponent}
        <DialogTitle
          sx={{
            fontSize: '22px',
            fontWeight: 'bold',
            color: '#fff',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            backgroundColor: '#181818',
            padding: '16px',
          }}
        >
          Create Invoice
          <IconButton onClick={onClose} sx={{ color: '#fff' }}>
            <Close />
          </IconButton>
        </DialogTitle>
        <Divider />
        <DialogContent
          sx={{
            backgroundColor: '#181818',
            padding: '24px',
            maxHeight: '70vh', // Limit total content height
            overflow: 'auto',
          }}
        >
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              // paddingBottom: 1,
              // marginBottom: 2,
              // padding: 1,
              // my: 5,
              marginBottom: 4,
            }}
          >
            <Box>
              <Typography variant="h6" color="red">
                Bill To:
              </Typography>
              <Typography sx={{ color: '#FFFFFF' }}>
                {booking ? capitalizeWords(booking.user.name) : 'N/A'}
              </Typography>
              <Typography sx={{ color: '#FFFFFF' }}>
                {booking
                  ? 'Phone:' + ' ' + '+91' + booking?.user.phoneNumber
                  : 'N/A'}
              </Typography>
            </Box>
            <Box sx={{ textAlign: 'right' }}>
              <Typography variant="h6" color="red">
                Invoice Details
              </Typography>
              <Typography sx={{ color: '#FFFFFF' }}>
                Invoice ID: {booking ? booking.bookingId : ''}
              </Typography>
              <Typography sx={{ color: '#FFFFFF' }}>
                Date: {booking ? formatDate(booking.date) : 'N/A'}
              </Typography>
            </Box>
          </Box>
          <Box
            sx={{
              maxHeight: '300px', // Adjust height threshold as needed
              overflowY: 'auto',
              pr: 1, // Optional padding-right for scrollbar space
            }}
          >
            {items.map((item, index) => (
              <Grid
                key={index}
                container
                spacing={2}
                alignItems="center"
                sx={{ marginBottom: 1 }}
              >
                <Grid item xs={4}>
                  <Typography gutterBottom color="#8A8D91">
                    Description
                  </Typography>
                  <TextField
                    fullWidth
                    variant="outlined"
                    value={item.item}
                    onChange={(e) =>
                      handleItemChange(index, 'item', e.target.value)
                    }
                    sx={{
                      backgroundColor: '#222',
                      borderRadius: '8px',
                      color: '#fff',
                    }}
                    disabled={loading}
                  />
                </Grid>
                <Grid item xs={2}>
                  <Typography gutterBottom color="#8A8D91">
                    Quantity
                  </Typography>
                  <TextField
                    fullWidth
                    variant="outlined"
                    type="text"
                    value={item.quantity}
                    onChange={(e) =>
                      handleItemChange(index, 'quantity', e.target.value)
                    }
                    sx={{
                      backgroundColor: '#222',
                      borderRadius: '8px',
                      color: '#fff',
                    }}
                    disabled={loading}
                  />
                </Grid>
                <Grid item xs={3}>
                  <Typography gutterBottom color="#8A8D91">
                    Unit Price
                  </Typography>
                  <TextField
                    fullWidth
                    variant="outlined"
                    type="number"
                    value={item.price}
                    onChange={(e) =>
                      handleItemChange(index, 'price', Number(e.target.value))
                    }
                    sx={{
                      backgroundColor: '#222',
                      borderRadius: '8px',
                      color: '#fff',
                    }}
                    disabled={loading}
                  />
                </Grid>
                <Grid item xs={3}>
                  <Typography gutterBottom color="#8A8D91">
                    Total Price
                  </Typography>
                  <TextField
                    fullWidth
                    variant="outlined"
                    type="number"
                    value={item.price * Number(item.quantity)}
                    // onChange={(e) =>
                    // handleItemChange(index, 'price', Number(e.target.value))
                    // }
                    sx={{
                      backgroundColor: '#222',
                      borderRadius: '8px',
                      color: '#fff',
                    }}
                    disabled={true}
                  />
                  {/* <IconButton
                    onClick={() => handleRemoveItem(index)}
                    sx={{ color: 'error.main' }}
                    disabled={loading}
                  >
                    <Delete />
                  </IconButton> */}
                </Grid>
              </Grid>
            ))}
          </Box>

          <Box display="flex" justifyContent="flex-end" mt={2}>
            <Button
              variant="outlined"
              startIcon={<Add />}
              onClick={handleAddItem}
              sx={{
                color: 'gray',
                borderColor: 'red',
                textTransform: 'none',
                borderRadius: '8px',
                '&:hover': {
                  backgroundColor: 'rgba(255, 0, 0, 0.05)',
                  borderColor: 'red',
                },
              }}
            >
              Add More
            </Button>
          </Box>
        </DialogContent>
        <Divider />
        <DialogActions
          sx={{
            backgroundColor: '#181818',
            padding: '16px',
            display: 'flex',
            justifyContent: 'space-between',
            gap: 5,
          }}
        >
          <Box>
            {/* <IconPrimaryButton
              title="Add More"
              onClick={handleAddItem}
              icon={<Add />}
            /> */}
          </Box>
          <Box display={'flex'} gap={2}>
            <SecondaryButton
              title="Reset"
              onClick={handleResetItems}
              disabled={!isDirty || loading}
            />

            <PrimaryButton
              title="Save"
              onClick={handleSaveItems}
              disabled={!isDirty || loading}
            />
          </Box>
        </DialogActions>
      </Box>
    </Dialog>
  );
};
