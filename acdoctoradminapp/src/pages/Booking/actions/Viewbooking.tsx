import { Engineering, Person } from '@mui/icons-material';
import {
  Box,
  CardContent,
  CardHeader,
  Divider,
  Grid,
  Typography,
} from '@mui/material';
import { GETBookingById } from '../../../services/booking';
import { useEffect, useState } from 'react';
import { IBooking } from '../../../utils/entities/interface';
import { Link, useParams } from 'react-router-dom';
import {
  capitalizeWords,
  formatDate,
  formatPhoneNumber,
} from '../../../utils/helper';
import { getBookingStatusLabel, Invoice } from './Assignbooking';
import { Backdoor } from '../../../components/common/Backdoor';
import { ViewBookedServices } from '../../../components/organisms/bsesrvices';
import { CustomerBookingDetails } from '../../../components/organisms/cbdetails';

interface OtherService {
  service: string;
  problem: string;
  comments: string;
}

interface AcList {
  services: string[];
  acList: Record<string, number | string>;
}

interface CopperPiping {
  comments: string;
  quantity: string;
  place: string;
}

interface ViewBookingProps {
  type?: 'REGULAR' | 'CUSTOMERHISTORY' | 'TECHNICIANHISTORY' | 'VIEWDETAIL';
}
export const ViewBooking = ({ type }: ViewBookingProps) => {
  const { bookingId } = useParams<{ bookingId: string }>();
  const [booking, setBooking] = useState<IBooking | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<
    'FIRST_HALF' | 'SECOND_HALF'
  >('FIRST_HALF');
  const [basicService, setBasicService] =
    useState<Record<string, Record<string, number>>>();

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

      const serviceAggregation: Record<string, Record<string, number>> = {};

      if (Array.isArray(data.serviceDetails)) {
        if (Array.isArray(data.serviceDetails)) {
          for (const details of data.serviceDetails) {
            if (
              !details ||
              !details.service_data ||
              details.service_data.key === undefined
            ) {
              // Optionally log the invalid row for debugging:
              console.warn(
                'serviceDetails row missing service_data or key:',
                details
              );
              continue; // Skip bad entries!
            }
            const key = details.service_data.key;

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

              const acList: Record<string, number | string> =
                filteredCommercialAc.reduce(
                  (acc, { acType, quantity }) => {
                    if (/^\d+$/.test(quantity)) {
                      // Only add if previous value is a number, else start from Number(quantity)
                      acc[acType] =
                        typeof acc[acType] === 'number'
                          ? (acc[acType] as number) + Number(quantity)
                          : Number(quantity);
                    } else if (quantity) {
                      acc[acType] = quantity;
                    }
                    return acc;
                  },
                  {} as Record<string, number | string>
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

            const acType = details.acType
              ? details.acType.toUpperCase()
              : 'UNKNOWN';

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
    } catch (error) {
      console.error('Error fetching booking details:', error);
    }
  };

  console.log('TYPE', type);
  return (
    <>
      <Backdoor
        title={
          type === 'CUSTOMERHISTORY' || type === 'TECHNICIANHISTORY'
            ? 'Booking History'
            : type == 'VIEWDETAIL'
              ? 'View Booking'
              : 'Booking Details'
        }
      />
      <Divider />
      <Box
        sx={{
          backgroundColor: '#1C1C1C',
          color: '#fff',
          borderRadius: 2,
          m: 3,
        }}
      >
        {(!type || ['TECHNICIANHISTORY', 'VIEWDETAIL'].includes(type)) && (
          <CustomerBookingDetails
            booking={booking}
            type={
              ['TECHNICIANHISTORY', 'VIEWDETAIL'].includes(type as string)
                ? type
                : undefined
            }
          />
        )}

        {type === 'CUSTOMERHISTORY' && (
          <TechnicianBookingCard booking={booking} />
        )}

        {/* Service Details */}
        <ViewBookedServices
          basicService={basicService || null}
          otherService={otherService || null}
          copperpipingService={copperpipingService || null}
          amcservice={amcservice || null}
          commercialAcService={commercialAcService || null}
        />
        {type == 'CUSTOMERHISTORY' && <Divider sx={{ borderColor: '#444' }} />}
        {type == 'TECHNICIANHISTORY' && (
          <Divider sx={{ borderColor: '#444' }} />
        )}
        {type == 'VIEWDETAIL' && <Divider sx={{ borderColor: '#444' }} />}
        {/* Invoice Setion  */}
        {booking &&
          Array.isArray(booking.orderItems) &&
          booking.orderItems.length > 0 &&
          ['IN_PROGRESS', 'PAYMENT_PENDING', 'PAID'].includes(
            booking.status
          ) && (
            <>
              {' '}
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
        {type && ['CUSTOMERHISTORY', 'TECHNICIANHISTORY'].includes(type) && (
          <ACServiceDetails />
        )}
      </Box>
    </>
  );
};

const TechnicianBookingCard = ({ booking }: { booking: IBooking | null }) => {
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
                <Typography variant="h6">Technician Detail</Typography>{' '}
                <Engineering />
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
        <Divider sx={{ borderColor: '#444' }} />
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
              Technician Name
            </Grid>
            <Grid item xs={4}>
              <Typography
                variant="body1"
                component={Link} // Makes it behave like a link
                to={`/technicians/${booking?.technician._id}`} // Navigate to technician details
                sx={{
                  color: '#0BE600',
                  textDecoration: 'underline',
                  cursor: 'pointer',
                }}
              >
                {booking?.technician.name}
              </Typography>
            </Grid>

            <Grid item xs={2} sx={{ color: 'gray' }}>
              Technician Number{' '}
            </Grid>
            <Grid item xs={4}>
              <Typography
                variant="body1"
                sx={{
                  color: '#FFFFFF',
                }}
              >
                {booking?.technician.phoneNumber &&
                  formatPhoneNumber(booking?.technician.phoneNumber)}
              </Typography>
            </Grid>
            <Grid item xs={2} sx={{ color: 'gray' }}>
              Technician Email
            </Grid>
            <Grid item xs={4}>
              <Typography
                variant="body1"
                sx={{
                  color: '#FFFFFF',
                }}
              >
                {booking?.technician.email || 'N/A'}
              </Typography>
            </Grid>
            <Grid item xs={2} sx={{ color: 'gray' }}>
              Booking Date
            </Grid>
            <Grid item xs={4}>
              <Typography
                variant="body1"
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
                variant="body1"
                sx={{
                  color: '#FFFFFF',
                }}
              >
                {capitalizeWords((booking?.slot ?? '').replace('_', ' ')) ||
                  'N/A'}
              </Typography>
            </Grid>
          </Grid>
        </CardContent>
      </Box>
      <Divider sx={{ borderColor: '#444' }} />
    </>
  );
};

const ACServiceDetails = () => {
  const data = {
    total: '16000.00',
    bookingService: 'Repair',
    subService: 'WINDOW AC - 2',
    inverter: 'Inverter',
    tr: '1.5 Tr',
    brand: 'Samsung',
    acType: 'Window air conditioner',
    starRating: '4 Star',
    numOfACs: '15',
    parts: {
      'Copper Pipe': '12345',
      Cable: '12345',
      'Drain Pipe (Soft)': '12345',
      'Drain Pipe (Hard)': '12345',
      'Gas Charging': '12345',
      'Gas Top-Up': '12345',
      Capacitor: '12345',
      Contactor: '12345',
      'Outdoor Stand': '12345',
      Jiri: '12345',
      'Core Cutting': '12345',
      No2: '12345',
    },
    partTakenToWorkshop: 'Yes',
    partName: 'Motor',
    amountPaid: '1200',
    paymentMode: 'Online',
    remark: `There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable.`,
    images: [
      'https://acdoctor-service-booking-system.s3.ap-south-1.amazonaws.com/dev/service/banner/6B%20Commercial%20.jpeg', // Replace with actual image URLs
      'https://acdoctor-service-booking-system.s3.ap-south-1.amazonaws.com/dev/service/banner/6B%20Commercial%20.jpeg',
    ],
  };

  return (
    <Box
      sx={{
        borderRadius: 2,

        color: 'white',
      }}
    >
      <Divider sx={{ borderColor: '#444' }} />
      {/* Booking Information */}
      <Grid container spacing={2} sx={{ mb: 2, p: 3 }}>
        {[
          ['Booking Service', data.bookingService],
          ['Brand', data.brand],
          ['Booking Sub-Service', data.subService],
          ['AC Type', data.acType],
          ['Inverter', data.inverter],
          ['Star Rating', data.starRating],
          ['Tr', data.tr],
          ['Number of ACs', data.numOfACs],
        ].map(([label, value], index) => (
          <Grid item xs={6} key={index}>
            <Box sx={{ display: 'flex' }}>
              <Typography variant="body1" sx={{ color: '#BDBDBD', flex: 0.5 }}>
                {label}
              </Typography>
              <Typography variant="body1" sx={{ flex: 1, color: '#FFFFFF' }}>
                {value}
              </Typography>
            </Box>
          </Grid>
        ))}
      </Grid>

      <Divider sx={{ bgcolor: '#424242', mb: 2 }} />

      <Box>
        <Grid container spacing={2} sx={{ mb: 2, p: 3 }}>
          {Object.entries(data.parts).map(([part, amount], index) => (
            <Grid item xs={4} key={index}>
              <Box sx={{ display: 'flex' }}>
                <Typography variant="body1" sx={{ color: '#BDBDBD', flex: 1 }}>
                  {part}
                </Typography>
                <Typography variant="body1" sx={{ color: '#FFFFFF', flex: 1 }}>
                  {amount}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Box>

      <Divider sx={{ bgcolor: '#424242' }} />

      {/* Workshop & Payment Details */}
      <Grid container spacing={2} sx={{ mb: 3, p: 3 }}>
        {[
          ['Part Taken to Workshop', data.partTakenToWorkshop],
          ['Part Name', data.partName],
          ['Amount Paid', data.amountPaid],
          ['Payment Mode', data.paymentMode],
        ].map(([label, value], index) => (
          <Grid item xs={6} key={index}>
            <Box sx={{ display: 'flex' }}>
              <Typography variant="body1" sx={{ color: '#BDBDBD', flex: 0.5 }}>
                {label}
              </Typography>

              <Typography
                variant="body1"
                color={index === 3 ? '#0BE600' : '#FFFFFF'}
                sx={{ flex: 0.5 }}
              >
                {value}
              </Typography>
            </Box>
          </Grid>
        ))}
      </Grid>
      <Divider sx={{ bgcolor: '#424242' }} />
      {/* Remark Section */}
      <Box sx={{ p: 3 }}>
        <Typography variant="body1" sx={{ mb: 1 }}>
          Remark
        </Typography>
        <Typography variant="body1" sx={{ color: '#FFFFFF', flex: 1 }}>
          {data.remark}
        </Typography>
      </Box>

      <Grid container spacing={2} sx={{ p: 3 }}>
        {data.images.map((img, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Box
              component="img"
              src={img}
              alt={`AC Repair ${index}`}
              sx={{
                width: '100%',
                height: 200,
                objectFit: 'cover',
                borderRadius: 2,
              }}
            />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};
