import {
  Box,
  CardContent,
  CardHeader,
  Divider,
  Grid,
  Typography,
} from '@mui/material';
import { IBooking } from '../../utils/entities/interface';
import { Person } from '@mui/icons-material';
import { getBookingStatusLabel } from '../../pages/Booking/actions/Assignbooking';
import {
  capitalizeWords,
  formatDate,
  formatPhoneNumber,
} from '../../utils/helper';
import { Link } from 'react-router-dom';

export const CustomerBookingDetails = ({
  booking,
  type,
}: {
  booking: IBooking | null;
  type?: 'REGULAR' | 'CUSTOMERHISTORY' | 'TECHNICIANHISTORY' | 'VIEWDETAIL';
}) => {
  return (
    <>
      {/* Booking Detail Card */}
      <Box
        sx={{
          backgroundColor: 'transparent',
          color: '#fff',
          borderRadius: 2,
        }}
      >
        <CardHeader
          title={
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                {type === 'VIEWDETAIL' ? (
                  <Typography variant="h6">Booking Detail</Typography>
                ) : (
                  <>
                    <Typography variant="h6">Customer Detail</Typography>
                    <Person />
                  </>
                )}
              </Box>
              <Typography variant="body1">
                Status:{' '}
                <span style={{ color: '#0BE600' }}>
                  {booking?.status && getBookingStatusLabel(booking?.status)}
                </span>
              </Typography>
            </Box>
          }
        />
        <Divider sx={{ borderColor: '#565656' }} />
        <CardContent sx={{ backgroundColor: '#232323', p: 3 }}>
          <Grid
            container
            spacing={1}
            sx={{
              display: 'flex',
              justifyContent: 'flex-start',
              //   border: '2px solid red',
            }}
          >
            <Grid item xs={2} sx={{ color: 'gray' }}>
              Full Name
            </Grid>
            <Grid item xs={4}>
              <Typography
                variant="body2"
                component={Link} // Makes it behave like a link
                to={`/customers/${booking?.technician._id}`} // Navigate to technician details
                sx={{
                  color: '#0BE600',
                  textDecoration: 'underline',
                  cursor: 'pointer',
                }}
              >
                {capitalizeWords(booking?.user.name ?? '')}
              </Typography>
            </Grid>
            <Grid item xs={2} sx={{ color: 'gray' }}>
              Contact Number
            </Grid>
            <Grid item xs={4}>
              <Typography
                variant="body2"
                sx={{
                  color: '#FFFFFF',
                }}
              >
                {formatPhoneNumber(booking?.user.phoneNumber ?? '')}
              </Typography>
            </Grid>
            <Grid item xs={2} sx={{ color: 'gray' }}>
              Customer Type
            </Grid>
            <Grid item xs={4}>
              <Typography
                variant="body2"
                sx={{
                  color: '#FFFFFF',
                }}
              >
                {booking?.user?.type
                  ? capitalizeWords(booking?.user?.type).replace('_', ' ')
                  : 'N/A'}
              </Typography>
            </Grid>
            <Grid item xs={2} sx={{ color: 'gray' }}>
              Booking Date
            </Grid>
            <Grid item xs={4}>
              <Typography
                variant="body2"
                sx={{
                  color: '#FFFFFF',
                }}
              >
                {formatDate(booking?.date)}
              </Typography>
            </Grid>

            <Grid item xs={2} sx={{ color: 'gray' }}>
              Booking Slot
            </Grid>
            <Grid item xs={4}>
              <Typography
                variant="body2"
                sx={{
                  color: '#FFFFFF',
                }}
              >
                {(booking?.slot &&
                  capitalizeWords(booking?.slot.replace('_', ' '))) ||
                  'N/A'}
              </Typography>
            </Grid>
            <Grid item xs={2} sx={{ color: 'gray' }}>
              Service Address
            </Grid>
            <Grid item xs={4}>
              <Typography
                variant="body2"
                sx={{
                  color: '#FFFFFF',
                }}
              >
                {booking?.addressDetails?.[0]?.saveAs
                  ? capitalizeWords(booking.addressDetails[0].saveAs)
                  : 'N/A'}
              </Typography>
            </Grid>
            <Grid item xs={2} sx={{ color: 'gray' }}>
              Address
            </Grid>
            <Grid item xs={10}>
              <Typography variant="body2" sx={{ color: '#FFFFFF' }}>
                {[
                  booking?.addressDetails[0]?.house,
                  booking?.addressDetails[0]?.street,
                  booking?.addressDetails[0]?.landmark,
                  booking?.addressDetails[0]?.city,
                  booking?.addressDetails[0]?.state,
                  booking?.addressDetails[0]?.zipcode,
                ]
                  .filter(Boolean) // Removes undefined/null values
                  .join(', ')}
              </Typography>
            </Grid>
          </Grid>
        </CardContent>
        <Divider sx={{ borderColor: '#565656' }} />
      </Box>
    </>
  );
};
