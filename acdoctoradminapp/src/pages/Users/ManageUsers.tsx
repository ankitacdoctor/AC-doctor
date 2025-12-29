import React, { useEffect, useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Divider,
} from '@mui/material';

import EditIcon from '@mui/icons-material/Edit';
import AddIcon from '@mui/icons-material/Add';

import {
  ArrowBackIos,
  ArrowForwardIos,
  EditNote,
  RemoveRedEyeOutlined,
} from '@mui/icons-material';
import { IBooking, IUser, IUserAddress } from '../../utils/entities/interface';
import { GetAdresses, GETUser, UserBookings } from '../../services/users';
import { useNavigate, useParams } from 'react-router-dom';
import CreateUserModal from '../Booking/actions/AddUserModal';
import EditAddressDialog from '../Booking/actions/EditAddress';
import { capitalizeWords, DateDDMMYYYY, formatDate } from '../../utils/helper';

import { Chip } from '@mui/material';
import { Backdoor } from '../../components/common/Backdoor';

const UserDetail = () => {
  const { userId } = useParams();
  const [user, setUser] = useState<IUser | null>(null);
  const [openCustomer, setOpenCustomer] = useState<boolean>(false);

  useEffect(() => {
    if (userId) {
      fetchUserDetails(userId);
    }
  }, []);

  const fetchUserDetails = async (userId: string) => {
    const user = await GETUser(userId);
    setUser(user);
  };

  const reloadUser = () => {
    if (userId) {
      fetchUserDetails(userId);
    }
  };
  return (
    <Box sx={{ backgroundColor: '#121212', minHeight: '100vh' }}>
      <Backdoor title="User Detail" />
      <Divider />
      <Box sx={{ p: 3 }}>
        <Box
          sx={{
            backgroundColor: '#1C1C1C',
            borderTopLeftRadius: 10,
            borderTopRightRadius: 10,
            padding: 3,
          }}
        >
          <Typography variant="h6" color={'#FFFFFF'}>
            {user?.name && capitalizeWords(user?.name)} Detail
          </Typography>
        </Box>

        <CreateUserModal
          open={openCustomer}
          onClose={() => setOpenCustomer(false)}
          onSaved={reloadUser}
          customer={user ? user : null}
        />

        <Box
          display="flex"
          gap={2}
          sx={{ backgroundColor: '#1C1C1C', paddingX: 0 }}
        >
          <Card
            sx={{
              flex: 1,
              backgroundColor: '#222',
              color: 'white',
              p: 1,
              border: '1px solid #444',
            }}
          >
            <CardContent>
              <Box
                display="flex"
                justifyContent="flex-end"
                alignItems="center"
                mb={2}
              >
                <Button
                  variant="contained"
                  color="error"
                  size="small"
                  startIcon={<EditIcon />}
                  sx={{ borderRadius: 2 }}
                  onClick={() => setOpenCustomer(true)}
                >
                  Edit
                </Button>
              </Box>
              {[
                {
                  label: 'Full Name',
                  value:
                    (user && user.name && capitalizeWords(user?.name)) || 'N/A',
                },
                {
                  label: 'Email Address',
                  value: user?.email || 'N/A',
                },
                { label: 'Contact Number', value: '+91 ' + user?.phoneNumber },
                {
                  label: 'Customer Type',
                  value:
                    user &&
                    user?.type &&
                    capitalizeWords(user?.type).replace('_', ' '),
                },
              ].map((item, index) => (
                <Box
                  key={index}
                  display="flex"
                  justifyContent="flex-start"
                  alignItems="center"
                  mt={2}
                >
                  <Typography
                    variant="body1"
                    sx={{
                      color: '#8A8D91',
                    }}
                    flex={1}
                  >
                    {item.label}
                  </Typography>
                  <Typography
                    flex={1.5}
                    sx={{
                      color: '#FFFFFF',
                    }}
                    variant="body1"
                  >
                    {item.value}
                  </Typography>
                </Box>
              ))}
            </CardContent>
          </Card>

          <UserAddressesComp userId={userId ? userId : ''} />
        </Box>

        <UserBookingComp userId={userId ? userId : ''} />
      </Box>
    </Box>
  );
};

export default UserDetail;

const UserAddressesComp = ({ userId }: { userId: string }) => {
  const [userAddresses, setUserAddresses] = useState<IUserAddress[] | null>(
    null
  );
  const [openAddress, setOpenAddress] = useState(false);
  const [selectedAddress, setSelectedAddress] = useState<IUserAddress | null>(
    null
  );
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (userId) {
      fetchUserAddresses(userId);
    }
  }, [userId]);

  const fetchUserAddresses = async (userId: string) => {
    const addresses = await GetAdresses(userId);
    setUserAddresses(addresses.data);
  };

  const reloadAddresses = () => {
    fetchUserAddresses(userId);
  };

  const handleNext = () => {
    if (Array.isArray(userAddresses)) {
      setIndex((prev) => (prev < userAddresses.length - 1 ? prev + 1 : prev));
    }
  };

  const handlePrev = () => {
    setIndex((prev) => (prev > 0 ? prev - 1 : prev));
  };

  const handleEdit = () => {
    setSelectedAddress(userAddresses ? userAddresses[index] : null);
    setOpenAddress(true);
  };

  const getSaveAsBorderColor = (type: IUserAddress['saveAs']) => {
    switch (type) {
      case 'HOME':
        return '#4CAF50'; // Green
      case 'WORK':
        return '#2196F3'; // Blue
      case 'FRIEND':
        return '#FF9800'; // Orange
      case 'OTHER':
        return '#9E9E9E'; // Gray
      default:
        return '#ffffff'; // White fallback
    }
  };

  return (
    <>
      <Card
        sx={{
          flex: 1,
          backgroundColor: '#222',
          color: 'white',

          borderRadius: 2,
          border: '1px solid #444',
        }}
      >
        <CardContent sx={{ padding: 1 }}>
          <Box
            display="flex"
            sx={{ backgroundColor: '#1C1C1C' }}
            justifyContent="space-between"
            alignItems="center"
            // padding={}
            paddingX={2}
            paddingY={1}
            bgcolor="#1e1e1e"
            borderRadius={2}
          >
            <Typography variant="h6">User Addresses</Typography>
            <Button
              variant="contained"
              color="error"
              size="small"
              startIcon={<AddIcon />}
              onClick={() => {
                setSelectedAddress(null);
                setOpenAddress(true);
              }}
              sx={{ borderRadius: 2 }}
            >
              Add
            </Button>
          </Box>

          {Array.isArray(userAddresses) && userAddresses.length > 0 ? (
            <>
              {' '}
              <Box mt={2}>
                <Box
                  p={2}
                  bgcolor="#1e1e1e"
                  borderRadius={2}
                  border="1px solid #333"
                  // minHeight="120px"
                  position="relative"
                  display="flex"
                  flexDirection="column"
                  justifyContent="center"
                >
                  {/* SaveAs Label (HOME, WORK, etc.) */}
                  <Chip
                    label={userAddresses[index]?.saveAs}
                    size="small"
                    sx={{
                      position: 'absolute',
                      top: 8,
                      right: 8,
                      fontWeight: 'bold',
                      borderRadius: '8px',
                      border: `1px solid ${getSaveAsBorderColor(userAddresses[index]?.saveAs)}`,
                      color: getSaveAsBorderColor(userAddresses[index]?.saveAs), // Text color matches border
                      backgroundColor: 'transparent', // Fully transparent background
                      paddingX: '6px',
                      paddingY: '2px',
                    }}
                  />

                  {/* Address Details */}
                  <Typography variant="body1" fontWeight="bold" lineHeight={2}>
                    {capitalizeWords(userAddresses[index]?.house)},{' '}
                    {capitalizeWords(userAddresses[index]?.street)}
                  </Typography>
                  {userAddresses[index]?.landmark && (
                    <Typography variant="body1" color="gray">
                      Landmark: {capitalizeWords(userAddresses[index].landmark)}
                    </Typography>
                  )}
                  <Typography variant="body1" color="gray">
                    {capitalizeWords(userAddresses[index]?.city)},{' '}
                    {capitalizeWords(userAddresses[index]?.state)} -{' '}
                    {userAddresses[index]?.zipcode}
                  </Typography>

                  {/* Small Edit Icon Button at Bottom Right */}
                  <IconButton
                    onClick={handleEdit}
                    sx={{
                      position: 'absolute',
                      bottom: 8,
                      right: 8,
                      color: '#E31E25',

                      borderRadius: '50%',
                      padding: '8px',
                      transition: 'all 0.3s ease',
                    }}
                    size="medium"
                  >
                    <EditNote fontSize="small" />
                  </IconButton>
                </Box>
              </Box>
              <Box
                display="flex"
                justifyContent="space-between"
                alignItems={'center'}
                mt={2}
              >
                <IconButton
                  onClick={handlePrev}
                  disabled={index === 0}
                  sx={{ color: 'white' }}
                >
                  <ArrowBackIos />
                </IconButton>
                <Typography variant="body2">
                  {index + 1} / {userAddresses.length}
                </Typography>
                <IconButton
                  onClick={handleNext}
                  disabled={index === userAddresses.length - 1}
                  sx={{ color: 'white' }}
                >
                  <ArrowForwardIos />
                </IconButton>
              </Box>
            </>
          ) : (
            <Typography variant="body2" color="gray" mt={2}>
              No addresses found.
            </Typography>
          )}
        </CardContent>
      </Card>
      <EditAddressDialog
        open={openAddress}
        onClose={() => setOpenAddress(false)}
        exisitingAddress={selectedAddress}
        onSave={reloadAddresses}
        userId={userId}
      />
    </>
  );
};

export const UserBookingComp = ({ userId }: { userId: string }) => {
  const [history, setHistory] = useState<IBooking[] | null>(null);
  const navigate = useNavigate();
  useEffect(() => {
    if (userId) {
      FetchUserBookings(userId);
    }
  }, []);

  const FetchUserBookings = async (userId: string) => {
    const bookings = await UserBookings(userId);
    setHistory(bookings);
  };

  console.log('booking service', history);

  const cellStyle: React.CSSProperties = {
    padding: '8px 0',
    fontSize: 15,
    color: '#8A8D91',
    textAlign: 'center',
    border: 'none',
  };

  return (
    <div
      style={{
        // marginTop: 5,
        background: '#181818',
        // borderRadius: 18,
        borderEndStartRadius: 18,
        borderEndEndRadius: 18,
        color: '#F6F6F6',
        fontFamily: 'Inter, Arial, sans-serif',
        boxShadow: '0 2px 24px #00000044',
        paddingTop: 10,
      }}
    >
      <Typography
        variant="h6"
        sx={{
          marginBottom: 2,
          letterSpacing: 0.2,
          padding: '20px 14px 14px 14px',
          color: '#FFFFFF',
        }}
      >
        Booking History
      </Typography>

      <div style={{ height: 10 }} />
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr
            style={{
              background: '#232323',
              color: '#D6D6D6',
              fontSize: 13,
              fontWeight: 500,
              textAlign: 'center',
              borderTopLeftRadius: 8,
              borderTopRightRadius: 8,
            }}
          >
            <th style={{ padding: '10px 0', borderTopLeftRadius: 8 }}>
              Booking ID
            </th>

            <th style={{ padding: '10px 0' }}>Technician</th>
            <th style={{ padding: '10px 0' }}>Service</th>
            <th style={{ padding: '10px 0' }}>Sub-Service</th>
            <th style={{ padding: '10px 0' }}>Booking Slot</th>
            <th style={{ padding: '10px 0', borderTopRightRadius: 8 }}>View</th>
          </tr>
        </thead>
        <tbody>
          {Array.isArray(history) && history.length > 0 ? (
            history.map((row, i) => (
              <React.Fragment key={i}>
                {/* Top gap before each row */}
                <tr>
                  <td
                    colSpan={7}
                    style={{
                      height: 8,
                      background: 'transparent',
                      padding: 0,
                      border: 'none',
                    }}
                  ></td>
                </tr>
                <tr
                  style={{
                    background: '#181818',
                    borderTop: '1px solid #232323',
                    borderBottom: '1px solid #232323',
                  }}
                >
                  <td style={cellStyle}>{row.bookingId}</td>
                  <td style={cellStyle}>{row?.technician?.name || 'N/A'}</td>
                  <td style={cellStyle}>{row.service?.name || 'N/A'}</td>
                  <td style={cellStyle}>{'N/A'}</td>
                  <td style={cellStyle}>
                    {DateDDMMYYYY(row.date) +
                      ' - ' +
                      (row.slot === 'FIRST_HALF'
                        ? '1st'
                        : row.slot === 'SECOND_HALF'
                          ? '2nd'
                          : 'N/A')}
                  </td>

                  <td style={{ textAlign: 'center' }}>
                    <IconButton
                      sx={{ color: '#E31E25', textAlign: 'center' }}
                      onClick={() => navigate(`/customers/history/${row._id}`)}
                    >
                      <RemoveRedEyeOutlined />
                    </IconButton>
                  </td>
                </tr>
              </React.Fragment>
            ))
          ) : (
            <tr>
              <td
                colSpan={7}
                style={{
                  textAlign: 'center',
                  padding: '20px',
                  color: '#888',
                  fontSize: '14px',
                  background: '#181818',
                  borderTop: '1px solid #232323',
                }}
              >
                No booking history found
              </td>
            </tr>
          )}
        </tbody>
      </table>
      <div style={{ height: 12 }} />
    </div>
  );
};
