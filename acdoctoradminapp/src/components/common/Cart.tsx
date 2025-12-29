import { Add, Delete } from '@mui/icons-material';
import {
  Button,
  IconButton,
  TextField,
  Paper,
  Box,
  Typography,
  CircularProgress,
} from '@mui/material';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { OrderItem } from '../../utils/entities/interface';
import useSnackbar from '../../hooks/useSnackbar';
import { UpdateOrderItem } from '../../services/booking';

interface AddOrderItemsProps {
  orderItems: OrderItem[];
  onReload: () => void;
  bookingId: string;
}

export const CartItems = ({
  orderItems,
  onReload,
  bookingId,
}: AddOrderItemsProps) => {
  const [items, setItems] = useState<OrderItem[]>([]);
  const [originalItems, setOriginalItems] = useState<OrderItem[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [isDirty, setIsDirty] = useState<boolean>(false);
  const { SnackbarComponent, showSnackbar } = useSnackbar();

  useEffect(() => {
    if (Array.isArray(orderItems)) {
      setItems(orderItems);
      setOriginalItems(orderItems);
    }
  }, [orderItems]);

  const handleItemChange = (
    index: number,
    field: keyof OrderItem,
    value: string | number
  ) => {
    const newItems = [...items];
    newItems[index][field] = value as never;
    setItems(newItems);
    setIsDirty(true);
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
      const status = await UpdateOrderItem(bookingId, items);
      if (status === 200) {
        await showSnackbar('Cart Updated', 'success');
        onReload();
        setOriginalItems(items);
        setIsDirty(false);
      } else {
        await showSnackbar('Failed while Updating Cart', 'error');
        alert('Failed to save the items');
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
    onReload();
  };

  const checkIfDirty = (newItems: OrderItem[]) => {
    if (JSON.stringify(newItems) !== JSON.stringify(originalItems)) {
      setIsDirty(true);
    } else {
      setIsDirty(false);
    }
  };

  return (
    <Paper
      sx={{
        p: 3,
        height: '80%',
        flex: 1,
        borderRadius: '16px',
        boxShadow: 3,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      {SnackbarComponent}
      <Box sx={{ textAlign: 'right', mb: 3 }}>
        <Button
          startIcon={<Add />}
          onClick={handleAddItem}
          variant="contained"
          color="primary"
          disabled={loading}
          sx={{ borderRadius: '20px', fontWeight: 'bold' }}
        >
          Add Item
        </Button>
      </Box>
      <Box
        sx={{
          height: '80%',
          overflowY: 'auto',
          scrollbarWidth: 'none',
          mb: 3,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: items.length ? 'flex-start' : 'center',
        }}
      >
        {items.length ? (
          items.map((item, index) => (
            <Box
              key={index}
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                mb: 1,
                p: 1,
                borderRadius: '8px',
                width: '100%',
                // backgroundColor: '#f9f9f9',
                // boxShadow: 1,
              }}
            >
              <TextField
                label="Service Item "
                value={item.item}
                onChange={(e) =>
                  handleItemChange(index, 'item', e.target.value)
                }
                sx={{ flexGrow: 1, marginRight: '8px' }}
                disabled={loading}
              />
              <TextField
                label="Quantity"
                type="text"
                value={item.quantity}
                onChange={(e) =>
                  handleItemChange(index, 'quantity', e.target.value)
                }
                sx={{ width: '100px', marginRight: '8px' }}
                disabled={loading}
              />
              <TextField
                label="Price"
                type="number"
                value={item.price}
                onChange={(e) =>
                  handleItemChange(index, 'price', Number(e.target.value))
                }
                sx={{ width: '100px', marginRight: '8px' }}
                disabled={loading}
              />
              <IconButton
                onClick={() => handleRemoveItem(index)}
                sx={{ color: 'error.main' }}
                disabled={loading}
              >
                <Delete />
              </IconButton>
            </Box>
          ))
        ) : (
          <Typography variant="h6" color="textSecondary">
            Cart is empty
          </Typography>
        )}
      </Box>
      <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
        {loading ? (
          <CircularProgress size={24} sx={{ mr: 2 }} />
        ) : (
          <>
            <Button
              variant="contained"
              color="primary"
              onClick={handleSaveItems}
              disabled={!isDirty}
              sx={{ mr: 2, borderRadius: '20px', fontWeight: 'bold' }}
            >
              Save
            </Button>
            {isDirty && (
              <Button
                variant="outlined"
                color="secondary"
                onClick={handleResetItems}
                sx={{ borderRadius: '20px', fontWeight: 'bold' }}
              >
                Reset
              </Button>
            )}
          </>
        )}
      </Box>
    </Paper>
  );
};
