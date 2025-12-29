import { ArrowBack, Person } from '@mui/icons-material';
import {
  Box,
  Card,
  CardContent,
  CardHeader,
  Grid,
  Typography,
  Avatar,
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableCell,
  Paper,
  TableBody,
  Chip,
  Divider,
  Button,
} from '@mui/material';
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { GETBookingById, UpdateBookingStatus } from '../../services/booking';
import { IBooking } from '../../utils/entities/interface';
import { BookingStatus } from '../../utils/entities/type';
import useSnackbar from '../../hooks/useSnackbar';
import { formatDate } from '../../utils/helper';
import { Backdoor } from '../../components/common/Backdoor';
import { PrimaryButton } from '../../components/atoms/Button';

export const PaymentDetails = () => {
  const { paymentId } = useParams();
  const [payment, setPayment] = useState<IBooking | null>(null);
  const { showSnackbar, SnackbarComponent } = useSnackbar();
  const navigate = useNavigate();

  useEffect(() => {
    if (paymentId) fetchPaymentDetails(paymentId);
  }, [paymentId]);

  const fetchPaymentDetails = async (id: string) => {
    try {
      const result = await GETBookingById(id);
      setPayment(result.data);
    } catch (error) {
      console.error('Error fetching payment details:', error);
    }
  };

  const handleStatusChange = (status: BookingStatus) => {
    if (!paymentId) return;
    UpdateBookingStatus(paymentId, status)
      .then((responseStatus: number) => {
        if (responseStatus === 200) {
          showSnackbar('Amount Collected', 'success');
          setTimeout(() => {
            navigate(-1);
          }, 500);
        }
      })
      .catch((error: Error) => {
        showSnackbar(error.message, 'error');
        console.error(
          `Error updating Booking status to ${status}:`,
          error.message
        );
      });
  };

  return (
    <Box p={1} bgcolor="#121212" color="#ffffff">
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Backdoor title="Payment Details" />
        <Chip
          label="PENDING"
          color="warning"
          variant="outlined"
          sx={{ fontWeight: 'bold', color: '#ffa726' }}
        />
      </Box>
      <Divider sx={{ marginBottom: 3 }} />
      {SnackbarComponent}
      <Grid container spacing={3} padding={2}>
        {/* Customer Details */}
        <Grid item md={4} sm={12}>
          <Box
            sx={{
              borderRadius: 2,
              height: '100%',
              backgroundColor: '#1e1e1e',
              boxShadow: '0 4px 8px rgba(0,0,0,0.3)',
            }}
          >
            <CardHeader
              avatar={
                <Avatar sx={{ bgcolor: 'primary.main' }}>
                  {payment?.user.name.charAt(0) || 'N/A'}
                </Avatar>
              }
              title="Customer Details"
              subheader={payment?.user.name}
              subheaderTypographyProps={{ color: '#aaaaaa' }}
            />

            <Box padding={2}>
              {['Phone', 'Address', 'Landmark'].map((label, index) => (
                <Box key={label} sx={{ display: 'flex' }}>
                  <Typography
                    variant="body1"
                    sx={{ color: '#BDBDBD', flex: 1 }}
                  >
                    <strong>{label}:</strong>
                  </Typography>
                  <Typography variant="body1" sx={{ flex: 2 }}>
                    {index === 0
                      ? `${payment?.user?.countryCode || ''} ${payment?.user?.phoneNumber || 'N/A'}`
                      : index === 1
                        ? (payment &&
                            `${payment.addressDetails[0].house}, ${payment.addressDetails[0].street}, ${payment.addressDetails[0].city}, ${payment.addressDetails[0].state}, ${payment.addressDetails[0].zipcode}`) ||
                          'N/A'
                        : payment && payment.addressDetails[0].landmark}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Box>
        </Grid>

        {/* Technician Details */}
        <Grid item md={4} sm={12}>
          <Box
            sx={{
              borderRadius: 2,
              height: '100%',
              backgroundColor: '#1e1e1e',
              boxShadow: '0 4px 8px rgba(0,0,0,0.3)',
            }}
          >
            <CardHeader
              avatar={
                <Avatar
                  src={payment?.technician.profilePhoto}
                  alt={payment?.technician.name}
                />
              }
              title="Technician Details"
              subheader={payment?.technician.name}
              subheaderTypographyProps={{ color: '#aaaaaa' }}
            />
            <Box padding={2}>
              {['Phone', 'Position', 'Status'].map((label, index) => (
                <Box key={label} sx={{ display: 'flex' }}>
                  <Typography
                    variant="body1"
                    sx={{ color: '#BDBDBD', flex: 1 }}
                  >
                    <strong>{label}:</strong>
                  </Typography>
                  <Typography variant="body1" sx={{ flex: 2 }}>
                    {index === 0
                      ? `${payment?.technician?.countryCode || ''} ${payment?.technician?.phoneNumber || 'N/A'}`
                      : index === 1
                        ? payment?.technician?.position || 'N/A'
                        : payment?.technician?.status?.replace('_', ' ') ||
                          'N/A'}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Box>
        </Grid>

        {/* Booking Details */}
        <Grid item md={4} sm={12}>
          <Box
            sx={{
              borderRadius: 2,
              height: '100%',
              backgroundColor: '#1e1e1e',
              boxShadow: '0 4px 8px rgba(0,0,0,0.3)',
            }}
          >
            <CardHeader
              title="Booking Details"
              // subheader={payment?.bookingId}
              subheaderTypographyProps={{ color: '#aaaaaa' }}
            />
            <Box padding={2}>
              {['Booking Date', 'Booking ID', 'Time Slot'].map(
                (label, index) => (
                  <Box key={label} sx={{ display: 'flex' }}>
                    <Typography
                      variant="body1"
                      sx={{ color: '#BDBDBD', flex: 1 }}
                    >
                      <strong>{label}:</strong>
                    </Typography>
                    <Typography variant="body1" sx={{ flex: 2 }}>
                      {index === 0
                        ? `${formatDate(payment?.date) || 'N/A'}`
                        : index === 1
                          ? (payment && payment?.bookingId) || 'N/A'
                          : payment?.slot.replace('_', ' ')}
                    </Typography>
                  </Box>
                )
              )}
            </Box>
          </Box>
        </Grid>

        {/* Order Items Summary */}
        <Grid item xs={12}>
          <Box
            sx={{
              borderRadius: 2,
              backgroundColor: '#1e1e1e',
              boxShadow: '0 4px 8px rgba(0,0,0,0.3)',
            }}
          >
            <CardHeader title="Order Items Summary" />
            <CardContent>
              <TableContainer
              // component={Paper}
              // sx={{ backgroundColor: '#2e2e2e' }}
              >
                <Table>
                  <TableHead sx={{ background: '#222' }}>
                    <TableRow>
                      <TableCell>
                        <strong>Item</strong>
                      </TableCell>
                      <TableCell align="center">
                        <strong>Quantity</strong>
                      </TableCell>
                      <TableCell align="center">
                        <strong>Price</strong>
                      </TableCell>
                      <TableCell align="center">
                        <strong>Total</strong>
                      </TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {payment?.orderItems.map((item) => (
                      <TableRow key={item._id}>
                        <TableCell>{item.item}</TableCell>
                        <TableCell align="center">{item.quantity}</TableCell>
                        <TableCell align="center">₹{item.price}</TableCell>
                        <TableCell align="center">
                          ₹{item.price * Number(item.quantity)}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
              <Box
                sx={{
                  mt: 3,
                  p: 2,
                  borderRadius: 2,
                }}
              >
                <Typography variant="h6" align="right">
                  <strong>Total Amount:</strong> ₹{payment?.amount.toFixed(2)}
                </Typography>
              </Box>
            </CardContent>
          </Box>{' '}
          <Box display={'flex'} justifyContent={'flex-end'} marginY={3}>
            {' '}
            <Button
              sx={{
                color: '#fff',
                backgroundColor: '#0C9005', // A more refined blue
                // '&:hover': { backgroundColor: '#255BB2' }, // A darker shade for hover effect
                padding: 1,
                borderRadius: 2,
                marginLeft: 2,
                boxShadow: '0px 4px 6px rgba(0, 0, 0, 0.1)', // Soft shadow for depth
              }}
              startIcon={<Person />}
              onClick={() => {
                handleStatusChange('PAID');
              }}
            >
              Paid
            </Button>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};
