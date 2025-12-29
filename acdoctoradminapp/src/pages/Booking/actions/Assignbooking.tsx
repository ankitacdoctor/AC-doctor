import {
  ArrowBack,
  CheckCircle,
  CurrencyRupee,
  Downloading,
  Engineering,
  Payment,
  Pending,
  Person,
  Receipt,
  Wallet,
} from '@mui/icons-material';
import {
  Box,
  Button,
  Card,
  CardContent,
  CardHeader,
  Chip,
  Divider,
  Grid,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';
import { GETBookingById, UpdateBookingStatus } from '../../../services/booking';
import { useEffect, useState } from 'react';
import { IBooking } from '../../../utils/entities/interface';
import { useNavigate, useParams } from 'react-router-dom';
import { capitalizeWords, formatDate } from '../../../utils/helper';
import AssignTechnicianModal from './TechnicianModal';
import { BookingStatus } from '../../../utils/entities/type';
import { AddOrderItems } from '../../../components/common/AddOrderItem';
import { Backdoor } from '../../../components/common/Backdoor';
import useSnackbar from '../../../hooks/useSnackbar';
import { ViewBookedServices } from '../../../components/organisms/bsesrvices';
import { CustomerBookingDetails } from '../../../components/organisms/cbdetails';

interface OtherService {
  service: string;
  problem: string;
  comments: string;
}

interface AcList {
  services: string[];
  acList: Record<string, number>;
}

interface CopperPiping {
  comments: string;
  quantity: string;
  place: string;
}

export const AssignBooking = () => {
  const { bookingId } = useParams<{ bookingId: string }>();
  const navigate = useNavigate();
  const { showSnackbar, SnackbarComponent } = useSnackbar();
  const [booking, setBooking] = useState<IBooking | null>(null);
  const [assignModal, setAssignModal] = useState<boolean>(false);
  const [selectedSlot, setSelectedSlot] = useState<
    'FIRST_HALF' | 'SECOND_HALF'
  >('FIRST_HALF');
  const [basicService, setBasicService] =
    useState<Record<string, Record<string, number>>>();
  const [InvoiceModal, setInvoiceModal] = useState<boolean>(false);
  const [otherService, setOtherServices] = useState<OtherService | null>(null);
  const [copperpipingService, setCopperPipingService] =
    useState<CopperPiping | null>(null);
  const [amcservice, setAmcService] = useState<CopperPiping | null>(null);
  const [commercialAcService, setCommercialAcService] = useState<AcList | null>(
    null
  );

  useEffect(() => {
    if (bookingId) fetchBookingDetails(bookingId);
  }, [bookingId]);

  const fetchBookingDetails = async (id: string) => {
    try {
      const { data } = await GETBookingById(id);
      console.log('DATA', data.serviceDetails);
      const serviceAggregation: Record<string, Record<string, number>> = {};
      if (Array.isArray(data.serviceDetails)) {
        if (Array.isArray(data.serviceDetails)) {
          for (const details of data.serviceDetails) {
            const key = details.service_data?.key;
            if (!key) continue;
            // Skip saving if the service key matches any in the restricted list
            if (key == 'OTHER') {
              setOtherServices({
                service: key,
                problem: details.otherService,
                comments: details.comment,
              });
            }
            if (key === 'COMMERCIAL_AC') {
              // Filter only 'COMMERCIAL_AC' serviceDetails before reducing
              const filteredCommercialAc = data.serviceDetails.filter(
                (item) => item.service_data.key === 'COMMERCIAL_AC'
              );

              const acList: Record<string, number> =
                filteredCommercialAc.reduce(
                  (acc, { acType, quantity }) => {
                    acc[acType] = (acc[acType] || 0) + Number(quantity || 0);
                    return acc;
                  },
                  {} as Record<string, number>
                );

              setCommercialAcService({
                acList,
                services: details.services, // Use current `details` instead of first index
              });
            }
            if (key === 'COPPER_PIPING') {
              setCopperPipingService({
                comments: details.comment,
                quantity: details.quantity,
                place: details.place,
              });
            }
            if (key === 'AMC') {
              setAmcService({
                comments: details.comment,
                quantity: details.quantity,
                place: details.place,
              });
            }
            if (
              ['COMMERCIAL_AC', 'COPPER_PIPING', 'AMC', 'OTHER'].includes(key)
            )
              continue;

            const acType = details.acType.toUpperCase(); // Normalize casing
            const quantity = parseInt(details.quantity, 10) || 0; // Ensure it's a number

            if (!serviceAggregation[key]) {
              serviceAggregation[key] = {};
            }

            if (!serviceAggregation[key][acType]) {
              serviceAggregation[key][acType] = 0;
            }

            serviceAggregation[key][acType] += quantity;
          }
        }
      }

      setBasicService(serviceAggregation);

      setBooking(data);
      setSelectedSlot(data.slot);
      // setShowComponent(data.status == 'BOOKED' ? 1 : 2);
    } catch (error) {
      console.error('Error fetching booking details:', error);
    }
  };
  const handleStatusChange = (status: BookingStatus) => {
    if (!bookingId) return;
    UpdateBookingStatus(bookingId, status)
      .then((responseStatus: number) => {
        if (responseStatus === 200) {
          fetchBookingDetails(bookingId);
          showSnackbar('Booking Moved to' + ' ' + status.replace('_', ' '));
        }
      })
      .catch((error: Error) => {
        throw Error(error.message);
      });
  };

  const reloadBooking = () => {
    if (bookingId) {
      fetchBookingDetails(bookingId);
    }
  };

  return (
    <>
      {/* Header Section */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <Backdoor title="Assign Technician" />
        <Box>
          {SnackbarComponent}
          {booking && ['COMPLETE'].includes(booking.status) && (
            <Button
              sx={{
                color: '#fff',
                backgroundColor: '#407BFF',
                '&:hover': { backgroundColor: '#407BFF' },
                padding: '10px 20px',
                borderRadius: '14px',
                marginLeft: 2,
                marginRight: 3,
              }}
              startIcon={<Receipt />}
              onClick={() => setInvoiceModal(true)}
            >
              Create Invoice
            </Button>
          )}
        </Box>
        <AddOrderItems
          open={InvoiceModal}
          onClose={() => setInvoiceModal(false)}
          orderItems={
            booking && booking?.orderItems.length > 0 ? booking.orderItems : []
          }
          booking={booking ? booking : null}
          onReload={reloadBooking}
        />
      </Box>
      {/* Booking Detail Card */}
      <Divider />
      <Box
        sx={{
          backgroundColor: '#1C1C1C',
          color: '#fff',
          borderRadius: 2,
          m: 3,
        }}
      >
        <CustomerBookingDetails booking={booking} type={'VIEWDETAIL'} />
        {/* Service Details */}
        <ViewBookedServices
          basicService={basicService || null}
          otherService={otherService || null}
          copperpipingService={copperpipingService || null}
          amcservice={amcservice || null}
          commercialAcService={commercialAcService || null}
        />
        {/* <Divider sx={{ my: 2 }} /> */}
        {booking &&
          booking.orderItems.length > 0 &&
          ['PAYMENT_PENDING', 'PAID'].includes(booking.status) && (
            <>
              {' '}
              {/* Service Details */}
              <Divider sx={{ borderColor: '#565656' }} />
              <Box
                sx={{
                  backgroundColor: 'transparent',
                  color: '#fff',
                  borderRadius: 2,
                  paddingBottom: 2,
                }}
              >
                <CardHeader
                  title={
                    <Box
                      sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        p: 1,
                      }}
                    >
                      <Typography variant="h6">Invoice</Typography>
                    </Box>
                  }
                />

                <Invoice booking={booking} />
              </Box>{' '}
            </>
          )}
      </Box>

      <Box
        sx={{
          display: 'flex',
          justifyContent: 'flex-end',
          m: 3,
          //   width: '90%',
        }}
      >
        {' '}
        {booking &&
          ['TECHNICIAN_ASSIGNED', 'BOOKED'].includes(booking?.status) && (
            <Button
              sx={{
                color: '#fff',
                backgroundColor: '#E31E25',
                '&:hover': { backgroundColor: '#E31E25' },
                padding: '10px 20px',
                borderRadius: '14px',
              }}
              startIcon={<Engineering />}
              //   onClick={handleCreateBooking}
              onClick={() => setAssignModal(true)}
            >
              {booking?.status == 'TECHNICIAN_ASSIGNED'
                ? ' Re-assign Technician'
                : ' Assign Technician'}
            </Button>
          )}
        {booking?.status == 'TECHNICIAN_ASSIGNED' && (
          <Button
            sx={{
              color: '#fff',
              backgroundColor: '#FFAA01',
              '&:hover': { backgroundColor: '#FFAA01' },
              padding: '10px 20px',
              borderRadius: '14px',
              marginLeft: 2,
            }}
            startIcon={
              <Downloading
                sx={{
                  // fontSize: 30,
                  color: '#fff',
                  transform: 'rotate(180deg)', // flips the icon vertically
                }}
              />
            }
            //   onClick={handleCreateBooking}
            onClick={() => handleStatusChange('IN_PROGRESS')}
          >
            Mark in Progress
          </Button>
        )}
        {booking?.status == 'IN_PROGRESS' && (
          <Button
            sx={{
              color: '#fff',
              backgroundColor: '#407BFF',
              '&:hover': { backgroundColor: '#407BFF' },
              padding: '10px 20px',
              borderRadius: '14px',
              marginLeft: 2,
            }}
            startIcon={<CheckCircle />}
            //   onClick={handleCreateBooking}
            onClick={() => handleStatusChange('COMPLETE')}
          >
            Completed Job
          </Button>
        )}
        {booking?.status == 'COMPLETE' && (
          <Button
            sx={{
              color: '#fff',
              backgroundColor: '#FF5934',
              '&:hover': { backgroundColor: '#FF5934' },
              padding: '10px 20px',
              borderRadius: '14px',
              marginLeft: 2,
            }}
            startIcon={<Wallet />}
            //   onClick={handleCreateBooking}
            onClick={() => handleStatusChange('PAYMENT_PENDING')}
          >
            Payment Pending
          </Button>
        )}
        {booking?.status === 'PAYMENT_PENDING' && (
          <Button
            sx={{
              color: '#fff',
              backgroundColor: '#0C9005',
              padding: '10px 20px',
              borderRadius: '14px',
              marginLeft: 2,
              '&:hover': {
                backgroundColor: '#0C9005', // slightly darker green on hover
              },
            }}
            startIcon={<Person />}
            onClick={() => {
              handleStatusChange('PAID');
              // setTimeout(() => {
              //   navigate(-1);
              // }, 500);
            }}
          >
            Paid
          </Button>
        )}
        <AssignTechnicianModal
          isOpen={assignModal}
          onClose={() => setAssignModal(false)}
          bookingId={bookingId ? bookingId : ''}
          onReload={reloadBooking}
        />
      </Box>
    </>
  );
};

export const Invoice = ({ booking }: { booking: IBooking }) => {
  return (
    <Box
      sx={{
        margin: 'auto',
        padding: 1,
        background: '#1C1C1C',
        color: '#fff',
        borderRadius: 7,
        border: '0.5px solid red',
        mx: 2,
      }}
    >
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          // paddingBottom: 1,
          // marginBottom: 2,
        }}
      >
        <Box sx={{ padding: 2 }}>
          <Typography variant="h6" color="red">
            Bill To:
          </Typography>
          <Typography sx={{ color: '#FFFFFF' }}>{booking.user.name}</Typography>
          <Typography sx={{ color: '#FFFFFF' }}>
            {'Phone:' + ' ' + '+91' + booking.user.phoneNumber}
          </Typography>
        </Box>
        <Box sx={{ textAlign: 'right', padding: 2 }}>
          <Typography variant="h6" color="red">
            Invoice Details
          </Typography>
          <Typography sx={{ color: '#FFFFFF' }}>
            Invoice ID: {booking.bookingId}
          </Typography>
          <Typography sx={{ color: '#FFFFFF' }}>
            Date: {formatDate(booking.date)}
          </Typography>
        </Box>
      </Box>
      <TableContainer sx={{ background: 'transparent' }}>
        <Table>
          <TableHead sx={{ background: '#232323', textAlign: 'center' }}>
            <TableRow sx={{ textAlign: 'center' }}>
              <TableCell></TableCell>
              <TableCell sx={{ color: '#FFFFFF', textAlign: 'center' }}>
                Description
              </TableCell>
              <TableCell sx={{ color: '#FFFFFF', textAlign: 'center' }}>
                Quantity
              </TableCell>
              <TableCell sx={{ color: '#FFFFFF', textAlign: 'center' }}>
                Unit Price
              </TableCell>
              <TableCell sx={{ color: '#FFFFFF', textAlign: 'center' }}>
                Total
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {booking.orderItems.map((orderitem, index) => (
              <TableRow
                key={index}
                sx={{
                  '& td, & th': {
                    borderBottom: 'none',
                    textAlign: 'center',
                    verticalAlign: 'middle', // Optional: for vertical centering
                  },
                }}
              >
                <TableCell>{index + 1}</TableCell>
                <TableCell>{orderitem.item}</TableCell>
                <TableCell>
                  {orderitem?.quantity?.toString().padStart(2, '0') || '01'}
                </TableCell>
                <TableCell>
                  <CurrencyRupee
                    sx={{ fontSize: 16, verticalAlign: 'middle' }}
                  />
                  {orderitem.price.toFixed(2)}
                </TableCell>
                <TableCell>
                  <CurrencyRupee
                    sx={{ fontSize: 16, verticalAlign: 'middle' }}
                  />
                  {(orderitem.price * Number(orderitem.quantity)).toFixed(2)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <Box
        sx={{
          textAlign: 'right',
          marginTop: 2,
          padding: 2,
        }}
      >
        <Typography variant="h6" fontWeight={'bold'} textAlign={'center'}>
          Total:{' '}
          <CurrencyRupee sx={{ fontSize: 20, verticalAlign: 'middle' }} />
          {booking.amount.toFixed(2)}
        </Typography>
      </Box>
    </Box>
  );
};

export const getBookingStatusLabel = (status: BookingStatus): string => {
  const statusMap: Record<BookingStatus, string> = {
    BOOKED: 'Booking',
    ASSIGNMENT_PENDING: 'Pending Assignment',
    TECHNICIAN_ASSIGNED: 'Technician Assigned',
    IN_PROGRESS: 'In Progress',
    PAYMENT_PENDING: 'Payment Pending',
    PAID: 'Paid',
    CANCELLED: 'Cancelled',
    ASSIGNED: 'Assigned',
    COMPLETE: 'Completed Job',
    DONE: 'Job Done',
  };

  return statusMap[status] || status.replace('_', ' ');
};
