import React, { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  Chip,
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Divider,
  IconButton,
  Paper,
  Card,
  Collapse,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  DialogActions,
} from '@mui/material';
import {
  KeyboardArrowDown,
  KeyboardArrowUp,
  RemoveRedEyeOutlined,
  WorkOutline,
} from '@mui/icons-material';
import { TechnicianCard } from './components/TechnicianCard';
import { ProfessionalDetailsCard } from './components/ProfessionalCard';
import { useNavigate, useParams } from 'react-router-dom';
import {
  IBooking,
  ITechnician,
  IToolBagRequest,
} from '../../utils/entities/interface';
import {
  GetAttendance,
  GetTechnician,
  IAttendance,
  MarkAttendance,
  TechnicianHistory,
} from '../../services/technician';
import withComponentAuth from '../../hoc/withComponentAuth';
import {
  capitalizeWords,
  formatDate,
  getStatusColor,
} from '../../utils/helper';
import { Backdoor } from '../../components/common/Backdoor';
import { RequestToolBag } from '../../services/tool';
import useSnackbar from '../../hooks/useSnackbar';

import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { CalendarPicker } from '@mui/x-date-pickers/CalendarPicker';
import dayjs, { Dayjs } from 'dayjs';
import { PrimaryButton, SecondaryButton } from '../../components/atoms/Button';
const TechnicianDetail = () => {
  const { technicianId } = useParams();
  const [technician, setTechnician] = useState<ITechnician | null>(null);

  useEffect(() => {
    if (technicianId) fetchTechnician(technicianId);
  }, [technicianId]);

  const fetchTechnician = async (id: string) => {
    const result = await GetTechnician(id);
    setTechnician(result);
  };

  const refreshTechnician = () => {
    if (technicianId) fetchTechnician(technicianId);
  };

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        // padding: 1,
      }}
    >
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <Backdoor title={'View Technician'} />

        <Box px={3}>
          {technician && (
            <Chip
              label={technician?.status.replace('_', ' ')}
              color={getStatusColor(technician.status)}
              sx={{
                fontWeight: 'bold',
                fontSize: '0.875rem',
                textTransform: 'capitalize',
              }}
            />
          )}
        </Box>
      </Box>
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
            {technician?.name + ' ' + '(Technician)'}
          </Typography>
        </Box>
        <Box
          display="flex"
          gap={2}
          sx={{ backgroundColor: '#1C1C1C', paddingX: 0 }}
        >
          <TechnicianCard
            technician={technician}
            onRefresh={refreshTechnician}
          />

          <ProfessionalDetailsCard
            position={technician?.position as string}
            experience={technician?.experience as string}
            technicianId={technicianId}
            ProfessionalSkills={technician?.professionalSkills}
            technician={technician ? technician : null}
            onRefresh={refreshTechnician}
          />
        </Box>
        <FeatureSection technician={technician} />
        <TechnicianHistoryComp userId={technician?._id ? technician._id : ''} />
      </Box>
    </Box>
  );
};

export default withComponentAuth(TechnicianDetail);

export const TechnicianHistoryComp = ({ userId }: { userId: string }) => {
  const [history, setHistory] = useState<IBooking[] | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (userId) {
      FetchUserBookings(userId);
    }
  }, [userId]);

  const FetchUserBookings = async (userId: string) => {
    const bookings = await TechnicianHistory(userId);
    setHistory(bookings);
  };

  const cellStyle: React.CSSProperties = {
    padding: '8px 0',
    fontSize: 15,
    color: '#F6F6F6',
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
            </th>{' '}
            <th style={{ padding: '10px 0' }}>Customer</th>
            <th style={{ padding: '10px 0' }}>Service</th>
            <th style={{ padding: '10px 0' }}>Sub-Service</th>
            <th style={{ padding: '10px 0' }}>Date</th>
            <th style={{ padding: '10px 0' }}>Slot</th>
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
                  <td style={cellStyle}>{formatDate(row.date)}</td>
                  <td style={cellStyle}>
                    {capitalizeWords(row.slot).replace('_', ' ')}
                  </td>
                  <td style={{ textAlign: 'center' }}>
                    <IconButton
                      sx={{ color: '#E31E25', textAlign: 'center' }}
                      onClick={() => navigate(`/technician/history/${row._id}`)}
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
                No technician history found
              </td>
            </tr>
          )}
        </tbody>
      </table>
      <div style={{ height: 12 }} />
    </div>
  );
};

// export default LeaveManagement;

const FeatureSection = ({ technician }: { technician: ITechnician | null }) => {
  return (
    <Box
      display="flex"
      gap={2}
      sx={{
        backgroundColor: '#1C1C1C',
        paddingX: 0,
        pt: 2,
        alignItems: 'flex-start', // Align top
      }}
    >
      <Box sx={{ flex: 1 }}>
        <RequestToolbag
          technicianId={technician?._id || ''}
          toolBags={technician?.toolBagRequests}
        />
      </Box>
      <Box sx={{ flex: 1 }}>
        <AttendanceCalendar technicianId={technician?._id || ''} />
      </Box>
    </Box>
  );
};

const RequestToolbag = ({
  technicianId,
  toolBags,
  onRequested,
}: {
  technicianId: string;
  toolBags?: IToolBagRequest[] | null;
  onRequested?: () => void;
}) => {
  const [note, setNote] = useState('');
  const [loading, setLoading] = useState(false);
  const { SnackbarComponent, showSnackbar, resetSnackbar } = useSnackbar();

  const handleRequest = async () => {
    setLoading(true);
    try {
      const response = await RequestToolBag({ technicianId });
      if (response === 201) {
        showSnackbar('Tool bag Requested successfully', 'success');
        // fetchToolBags();
        setTimeout(() => {
          resetSnackbar();
        }, 1000);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
      setNote('');
    }
  };

  return (
    <Card
      sx={{
        backgroundColor: '#1C1C1C',
        color: 'white',
        borderRadius: 2,
        maxHeight: '400px', // Set a practical maximum height
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Header */}
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          p: 2,
        }}
      >
        {SnackbarComponent}
        <Typography variant="h6" fontWeight={600}>
          Toolbag & Tools
        </Typography>

        <Button
          onClick={handleRequest}
          variant="contained"
          startIcon={<WorkOutline />}
          disabled={!technicianId || loading}
          size="small"
          sx={{
            backgroundColor: '#d32f2f',
            '&:hover': { backgroundColor: '#b71c1c' },
            color: 'white',
            fontWeight: 700,
            textTransform: 'none',
            borderRadius: 2,
            px: 2,
            height: 36,
          }}
        >
          Request
        </Button>
      </Box>

      {/* Scrollable Content */}
      {toolBags && toolBags.length > 0 && (
        <Box sx={{ overflowY: 'auto', px: 2, pb: 2 }}>
          <ToolbagViewer toolbags={toolBags} />
        </Box>
      )}
    </Card>
  );
};

interface AttendanceCalendarProps {
  technicianId: string;
}

const AttendanceCalendar = ({ technicianId }: AttendanceCalendarProps) => {
  const today = dayjs();
  const [attendance, setAttendance] = useState<IAttendance[]>([]);
  const [selectedDate, setSelectedDate] = useState<Dayjs | null>(today);
  const { showSnackbar, SnackbarComponent } = useSnackbar();

  const [openModal, setOpenModal] = useState(false);
  const [modalDate, setModalDate] = useState<Dayjs | null>(null);
  const [modalType, setModalType] = useState<
    'PRESENT' | 'ABSENT' | 'LEAVE' | 'HOLIDAY'
  >('PRESENT');
  const [modalDescription, setModalDescription] = useState('');
  const [loading, setLoading] = useState(false);

  const [visibleMonth, setVisibleMonth] = useState<Dayjs>(
    today.startOf('month')
  );

  useEffect(() => {
    fetchAttendance(visibleMonth);
  }, [technicianId, visibleMonth]);

  const fetchAttendance = async (monthStart: Dayjs) => {
    const startOfMonth = monthStart.startOf('month').toDate();
    const endOfMonth = monthStart.endOf('month').toDate();

    try {
      const data = await GetAttendance({
        technicianId,
        startDate: startOfMonth,
        endDate: endOfMonth,
      });
      setAttendance(data);
    } catch (err) {
      console.error('Failed to fetch attendance:', err);
    }
  };
  const countByType = (type: IAttendance['type']) =>
    attendance.filter((a) => a.type === type).length;

  const attendanceMap = new Map(
    attendance.map((a) => [dayjs(a.date).format('YYYY-MM-DD'), a.type])
  );

  const handleSaveAttendance = async () => {
    if (!modalDate) return;

    setLoading(true);
    try {
      await MarkAttendance({
        technicianId,
        date: modalDate.toDate(),
        type: modalType,
        description: modalDescription,
      });

      await fetchAttendance(visibleMonth); // reload the calendar
      showSnackbar('Attendance Marked successfully!', 'success');
      setTimeout(() => {
        setOpenModal(false);
        setModalDescription('');
      }, 1000);
    } catch (err: any) {
      console.error('Error saving attendance:', err);
      showSnackbar(err?.message || 'Failed to save attendance', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card
      sx={{
        flex: 1,
        display: 'flex',
        flexDirection: { xs: 'column', sm: 'row' },
        backgroundColor: '#1C1C1C',
        border: '1px solid #333',
        borderRadius: 3,
        p: 2,
        gap: 3,
        boxShadow: '0 0 10px rgba(0,0,0,0.3)',
      }}
    >
      {SnackbarComponent}

      {/* Calendar */}
      <Box sx={{ flex: 1 }}>
        <Typography variant="h6" fontWeight={600} gutterBottom color="white">
          Attendance & Leaves
        </Typography>

        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <CalendarPicker
            date={selectedDate}
            onChange={(newDate) => setSelectedDate(newDate)}
            onMonthChange={(newMonth) => setVisibleMonth(dayjs(newMonth))}
            renderDay={(day, _selectedDate, _pickersDayProps) => {
              const dateStr = day.format('YYYY-MM-DD');
              const type = attendanceMap.get(dateStr);
              const isMarked = Boolean(type);

              return (
                <Box
                  key={dateStr}
                  sx={{
                    position: 'relative',
                    width: 36,
                    height: 36,
                    m: '2px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: '50%',
                    cursor: isMarked ? 'not-allowed' : 'pointer',
                    opacity: isMarked ? 0.5 : 1,
                    backgroundColor: day.isSame(today, 'day')
                      ? '#333'
                      : 'transparent',
                    color: 'white',
                    '&:hover': {
                      backgroundColor: isMarked ? 'transparent' : '#444',
                    },
                  }}
                  onClick={() => {
                    if (!isMarked) {
                      setModalDate(day);
                      setOpenModal(true);
                    }
                  }}
                >
                  <Typography variant="body2">{day.date()}</Typography>
                  {type && (
                    <Box
                      sx={{
                        position: 'absolute',
                        bottom: 2,
                        width: 6,
                        height: 6,
                        borderRadius: '50%',
                        backgroundColor:
                          type === 'PRESENT'
                            ? 'limegreen'
                            : type === 'ABSENT'
                              ? 'tomato'
                              : type === 'LEAVE'
                                ? 'orange'
                                : 'dodgerblue',
                      }}
                    />
                  )}
                </Box>
              );
            }}
          />
        </LocalizationProvider>
      </Box>

      <Dialog
        open={openModal}
        onClose={() => setOpenModal(false)}
        fullWidth
        maxWidth="sm"
        PaperProps={{
          sx: {
            borderRadius: 10,
            backgroundColor: '#181818',
            color: '#fff',
          },
        }}
      >
        <Box
          sx={{
            border: '1px solid #E31E25',
            borderRadius: 10,
            overflow: 'hidden',
          }}
        >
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
            Mark Attendance - {modalDate?.format('DD MMM YYYY')}
          </DialogTitle>
          <Divider />
          <DialogContent sx={{ backgroundColor: '#181818', padding: '24px' }}>
            <Typography gutterBottom>Attendance Type</Typography>
            <TextField
              select
              value={modalType}
              onChange={(e) => setModalType(e.target.value as any)}
              SelectProps={{ native: true }}
              fullWidth
            >
              <option value="PRESENT">Present</option>
              <option value="ABSENT">Absent</option>
              <option value="LEAVE">Leave</option>
              <option value="HOLIDAY">Holiday</option>
            </TextField>
            <Typography marginTop={2} gutterBottom>
              Description (optional)
            </Typography>
            <TextField
              value={modalDescription}
              onChange={(e) => setModalDescription(e.target.value)}
              multiline
              rows={3}
              fullWidth
            />
          </DialogContent>
          {/* <DialogActions>
            <Button onClick={() => setOpenModal(false)} disabled={loading}>
              Cancel
            </Button>
            <Button
              onClick={handleSaveAttendance}
              variant="contained"
              disabled={loading}
            >
              {loading ? 'Saving...' : 'Save'}
            </Button>
          </DialogActions> */}

          <DialogActions sx={{ backgroundColor: '#181818', padding: '16px' }}>
            <SecondaryButton
              title="Cancel"
              onClick={() => setOpenModal(false)}
              disabled={loading}
            />
            <PrimaryButton
              title={loading ? 'Marking...' : 'Mark'}
              onClick={handleSaveAttendance}
              disabled={loading}
            />
          </DialogActions>
        </Box>
      </Dialog>

      {/* Summary */}
      <Box
        sx={{
          flex: 1,
          backgroundColor: '#212121',
          borderRadius: 2,
          px: 3,
          py: 2,
          display: 'flex',
          flexDirection: 'column',
          color: '#e0e0e0',
          boxShadow: '0px 2px 10px rgba(0,0,0,0.2)',
        }}
      >
        <Typography
          variant="h6"
          fontWeight={700}
          sx={{
            mb: 2,
            color: '#f5f5f5',
            borderBottom: '1px solid #333',
            pb: 1,
          }}
        >
          {visibleMonth.format('MMMM YYYY')} Summary
        </Typography>

        <SummaryRow
          label="Present Days"
          value={countByType('PRESENT').toString()}
          color="limegreen"
        />
        <SummaryRow
          label="Absent Days"
          value={countByType('ABSENT').toString()}
          color="tomato"
        />
        <SummaryRow
          label="Leaves Taken"
          value={countByType('LEAVE').toString()}
          color="orange"
        />
        <SummaryRow
          label="Holidays"
          value={countByType('HOLIDAY').toString()}
          color="dodgerblue"
        />
      </Box>
    </Card>
  );
};

const SummaryRow = ({
  label,
  value,
  color,
}: {
  label: string;
  value: string;
  color: string;
}) => (
  <Box
    sx={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      py: 0.5,
    }}
  >
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
      <Box
        sx={{
          width: 10,
          height: 10,
          borderRadius: '50%',
          backgroundColor: color,
        }}
      />
      <Typography variant="body2" color="#aaa">
        {label}
      </Typography>
    </Box>
    <Typography variant="body2" fontWeight={600}>
      {value}
    </Typography>
  </Box>
);

const ToolbagViewer = ({ toolbags }: { toolbags: IToolBagRequest[] }) => {
  const Row = ({ row }: { row: IToolBagRequest }) => {
    const [open, setOpen] = useState(false);

    console.log('row', row);
    return (
      <>
        <TableRow>
          <TableCell sx={{ textAlign: 'left' }} component="th" scope="row">
            {row.assignedToolBag?.name || 'N/A'}
          </TableCell>
          <TableCell sx={{ textAlign: 'left' }}>
            {row.assignedToolBag?.tools?.length}
          </TableCell>
          <TableCell sx={{ textAlign: 'left' }}>
            <IconButton size="small" onClick={() => setOpen(!open)}>
              {open ? <KeyboardArrowUp /> : <KeyboardArrowDown />}
            </IconButton>
          </TableCell>
        </TableRow>
        <TableRow>
          <TableCell
            style={{ paddingBottom: 0, paddingTop: 0, textAlign: 'left' }}
            colSpan={6}
          >
            <Collapse in={open} timeout="auto" unmountOnExit>
              <Box sx={{ margin: 1 }}>
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell sx={{ textAlign: 'left' }}>
                        Item Name
                      </TableCell>
                      <TableCell sx={{ textAlign: 'left' }}>Quantity</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {row &&
                      row.assignedToolBag &&
                      row.assignedToolBag.tools.map((tool: any, idx: any) => (
                        <TableRow key={idx}>
                          <TableCell sx={{ textAlign: 'left' }}>
                            {tool.name}
                          </TableCell>
                          <TableCell sx={{ textAlign: 'left' }}>
                            {tool.quantity}
                          </TableCell>
                        </TableRow>
                      ))}
                  </TableBody>
                </Table>
              </Box>
            </Collapse>
          </TableCell>
        </TableRow>
      </>
    );
  };

  return (
    <Paper
      elevation={3}
      sx={{
        p: 1,
        width: '100%',

        maxHeight: '70%',
        overflowY: 'auto',
      }}
    >
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell sx={{ textAlign: 'left' }}>Toolbag Name</TableCell>
              <TableCell sx={{ textAlign: 'left' }}>Total Quantity</TableCell>
              <TableCell />
            </TableRow>
          </TableHead>
          <TableBody>
            {toolbags.map((bag, index) => (
              <Row key={index} row={bag} />
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
};
