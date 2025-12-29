import { Person, Phone, Search, Visibility } from '@mui/icons-material';
import {
  Box,
  Paper,
  TextField,
  Typography,
  Grid,
  Button,
  Snackbar,
  Alert,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  IconButton,
} from '@mui/material';
import { useState, useEffect } from 'react';
import {
  GETAvailableTechnicians,
  GetTechnician,
  GETTechnicians,
} from '../../services/technician';
import { ITechnician } from '../../utils/entities/interface';
import { AssignTechnician } from '../../services/booking';
import { capitalizeWords, getStatusLabel } from '../../utils/helper';
import MilitaryTechIcon from '@mui/icons-material/MilitaryTech';
import { useNavigate } from 'react-router-dom';
import { TechnicianPosition } from '../../utils/entities/type';

interface SearchTechnicianProps {
  bookingId: string | undefined;
  assignedTechnician: string;
  onTechnicianChange: (booking: string) => void;
  disable: boolean;
}

export const SearchTechnician = ({
  bookingId,
  assignedTechnician,
  onTechnicianChange,
  disable,
}: SearchTechnicianProps) => {
  const [technicians, setTechnicians] = useState<ITechnician[]>([]);
  const [assignedTech, setAssignedTech] = useState<ITechnician>();
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [filterPosition, setFilterPosition] = useState<
    TechnicianPosition | any
  >();
  const [snackbar, setSnackbar] = useState<{
    open: boolean;
    message: string;
    severity: 'success' | 'error';
  }>({
    open: false,
    message: '',
    severity: 'success',
  });

  useEffect(() => {
    fetchTechnicians(searchTerm, filterPosition);
    loadAssignTechnician(assignedTechnician);
  }, [assignedTechnician, searchTerm, filterPosition]);

  const loadAssignTechnician = async (assignedTechnician: string) => {
    if (assignedTechnician) {
      const result = await GetTechnician(assignedTechnician);
      setAssignedTech(result);
    }
  };

  const fetchTechnicians = async (
    searchQuery?: string,
    position?: TechnicianPosition | any
  ) => {
    setLoading(true);
    setError('');
    try {
      const response = await GETAvailableTechnicians({
        limit: 10000,
        searchQuery,
        position: position,
      });
      setTechnicians(response.data);
    } catch (err) {
      setError('Failed to fetch technicians.');
    } finally {
      setLoading(false);
    }
  };

  const filteredTechnicians = technicians.filter(
    (tech: ITechnician) =>
      tech.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tech.phoneNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tech.position.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleTechieAssign = async (techieId: string, bookId: string) => {
    try {
      // To Assign Technician Booking Should Created At a Time Of Booking Creation Can Not Assign Technician

      const result = await AssignTechnician(bookId, techieId);

      if (result === 200) {
        onTechnicianChange(bookId);
        setSnackbar({
          open: true,
          message: 'Technician assigned successfully!',
          severity: 'success',
        });
        setTimeout(() => {
          navigate(-1);
        }, 1000);
      } else {
        throw new Error('Assignment failed');
      }
    } catch {
      setSnackbar({
        open: true,
        message: 'Error assigning technician.',
        severity: 'error',
      });
    }
  };

  const handleSortChange = (e: any) => {
    setFilterPosition(e.target.value);
  };
  return (
    <>
      {bookingId ? (
        <Paper
          elevation={3}
          sx={{
            p: 2,
            height: '100%',
            // border: '1px solid red',
            // overflow: 'hidden',
            borderRadius: '8px',
          }}
        >
          {!disable && (
            <Box
              sx={{
                height: '15%',
                display: 'flex',
                alignItems: 'center',
                gap: 1,
              }}
            >
              <TextField
                fullWidth
                label="Search Technician"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                InputProps={{
                  startAdornment: <Search sx={{ color: 'white' }} />,
                }}
              />
              <FormControl variant="outlined" sx={{ minWidth: 120 }}>
                <InputLabel>Sort By</InputLabel>
                <Select
                  // value={sortOrder}
                  onChange={handleSortChange}
                  label="Sort By"
                >
                  <MenuItem value="">{capitalizeWords('All')}</MenuItem>
                  <MenuItem value="TECHNICIAN">
                    {capitalizeWords('TECHNICIAN')}
                  </MenuItem>
                  <MenuItem value="SENIOR TECHNICIAN">
                    {capitalizeWords('SENIOR TECHNICIAN')}
                  </MenuItem>
                  <MenuItem value="SUPERVISOR">
                    {capitalizeWords('SUPERVISOR')}
                  </MenuItem>
                  <MenuItem value="MANAGER">
                    {capitalizeWords('MANAGER')}
                  </MenuItem>
                </Select>
              </FormControl>
            </Box>
          )}

          {
            <>
              {assignedTech && (
                <Paper
                  elevation={1}
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    p: 1,
                    borderRadius: 2,
                    bgcolor: 'grey.900',
                    height: '20%',
                    // mb: 3,
                  }}
                >
                  <Box sx={{ flexGrow: 1 }}>
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        mt: 0.5,
                      }}
                    >
                      <Person
                        sx={{ color: '#BB86FC', mr: 1, fontSize: '1.2rem' }}
                      />
                      <Typography
                        variant="body2"
                        sx={{ fontSize: '0.875rem', color: 'grey.300' }}
                      >
                        {capitalizeWords(assignedTech.name)}
                      </Typography>
                    </Box>
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        mt: 0.5,
                      }}
                    >
                      <MilitaryTechIcon
                        sx={{ color: '#BB86FC', mr: 1, fontSize: '1.2rem' }}
                      />
                      <Typography
                        variant="body2"
                        sx={{ fontSize: '0.875rem', color: 'grey.300' }}
                      >
                        {capitalizeWords(assignedTech.position)?.replace(
                          '_',
                          ' '
                        )}
                      </Typography>
                    </Box>
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        mt: 0.5,
                      }}
                    >
                      <Phone
                        sx={{ color: '#BB86FC', mr: 1, fontSize: '1.2rem' }}
                      />
                      <Typography
                        variant="body2"
                        sx={{ fontSize: '0.875rem', color: 'grey.300' }}
                      >
                        {assignedTech.phoneNumber}
                      </Typography>
                    </Box>
                  </Box>
                  <Button
                    variant="contained"
                    size="small"
                    sx={{
                      bgcolor: 'success.main',
                      color: 'white',
                      borderRadius: '20px',
                      px: 2,
                      '&:hover': { bgcolor: 'success.dark' },
                    }}
                    disabled
                  >
                    Assigned
                  </Button>
                  <IconButton
                    aria-label="view"
                    sx={{ ml: 1 }}
                    onClick={() => navigate(`/technicians/${assignedTech._id}`)}
                  >
                    <Visibility />
                  </IconButton>
                </Paper>
              )}
              <Box
                sx={{
                  height: assignedTech ? '60%' : '85%',
                  overflowY: 'auto',
                  scrollbarWidth: 'none',
                  mt: 1,
                  // border: '1px solid red',
                }}
              >
                <Grid container spacing={1}>
                  {!disable &&
                    filteredTechnicians.map((tech: ITechnician) => (
                      <Grid item xs={12} key={tech._id}>
                        <Paper
                          elevation={1}
                          sx={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            p: 1,
                            borderRadius: '8px',
                            bgcolor: 'grey.900',
                          }}
                        >
                          <Box sx={{ flexGrow: 1 }}>
                            <Typography
                              variant="h6"
                              sx={{ fontSize: '1rem', color: 'white' }}
                            >
                              {capitalizeWords(tech.name)}
                            </Typography>
                            <Typography
                              variant="caption"
                              // sx={{ color: 'white' }}
                            >
                              <i>{tech.position?.toLowerCase()}</i>
                            </Typography>
                          </Box>
                          <Button
                            variant="contained"
                            size="small"
                            sx={{
                              bgcolor: 'success.main',
                              color: 'white',
                              borderRadius: '20px',
                              '&:hover': {
                                bgcolor: 'success.dark',
                              },
                            }}
                            disabled={tech.position == 'HELPER'}
                            onClick={() =>
                              handleTechieAssign(tech._id, bookingId)
                            }
                          >
                            {assignedTech && assignedTech._id
                              ? 'Reassign'
                              : 'Assign'}
                          </Button>

                          <IconButton
                            aria-label="view"
                            sx={{ ml: 1 }}
                            onClick={() => navigate(`/technicians/${tech._id}`)}
                          >
                            <Visibility />
                          </IconButton>
                        </Paper>
                      </Grid>
                    ))}
                </Grid>
              </Box>
            </>
          }

          <Snackbar
            open={snackbar.open}
            autoHideDuration={6000}
            onClose={() => setSnackbar({ ...snackbar, open: false })}
          >
            <Alert
              onClose={() => setSnackbar({ ...snackbar, open: false })}
              severity={snackbar.severity}
              sx={{ width: '100%' }}
            >
              {snackbar.message}
            </Alert>
          </Snackbar>
        </Paper>
      ) : (
        <>
          {!bookingId && (
            <Box
              display="flex"
              alignItems="center"
              justifyContent="center"
              height="90%"
              mb={2}
              p={1}
              border={1}
              borderColor="rgba(255, 255, 255, 0.12)"
              borderRadius={4}
              bgcolor="#1E1E1E"
            >
              <Typography sx={{ color: 'gray', opacity: 0.6 }}>
                Create Booking First To Assign Technician
              </Typography>
            </Box>
          )}
        </>
      )}
    </>
  );
};
