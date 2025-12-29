import { Assignment, ArrowForward } from '@mui/icons-material';
import {
  Avatar,
  Button,
  Card,
  CardContent,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Typography,
  Box,
  TextField,
  IconButton,
  Tooltip,
} from '@mui/material';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { IBooking } from '../../utils/entities/interface';
import { DateField } from '../../pages/Booking/Details';

interface HistoryCardProps {
  fetchHistory: (
    id: string,
    startDate?: Date,
    endDate?: Date
  ) => Promise<IBooking[]>;
  id: string;
  title: string;
  filter?: boolean;
}

export const HistoryCard: React.FC<HistoryCardProps> = ({
  fetchHistory,
  id,
  title,
  filter,
}) => {
  const [data, setData] = useState<IBooking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [startDate, setStartDate] = useState<string | null>(null);
  const [endDate, setEndDate] = useState<string | null>(null);
  const [filterError, setFilterError] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (id) fetchData(id);
  }, [id]);

  const fetchData = async (
    id: string,
    startDate?: string | null,
    endDate?: string | null
  ) => {
    try {
      setLoading(true);
      const result = await fetchHistory(
        id,
        startDate ? new Date(startDate) : undefined,
        endDate ? new Date(endDate) : undefined
      );
      setData(result);
      setError(null);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch data');
    } finally {
      setLoading(false);
    }
  };

  const applyFilter = () => {
    if (!startDate || !endDate) {
      setFilterError('Both start and end dates are required.');
      return;
    }
    if (new Date(startDate) > new Date(endDate)) {
      setFilterError('Start date must be before end date.');
      return;
    }
    setFilterError(null);
    fetchData(id, startDate, endDate);
  };

  const resetFilters = () => {
    setStartDate(null);
    setEndDate(null);
    setFilterError(null);
    fetchData(id);
  };

  return (
    <Card sx={{ height: '100%', position: 'relative' }}>
      <CardContent>
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Typography variant="h6" gutterBottom>
            {title}
          </Typography>
          {filter && (
            <Box display="flex" gap={1} alignItems="center">
              <DateField
                label="Start Date"
                type="date"
                value={startDate || ''}
                onChange={(e) => setStartDate(e.target.value)}
                InputLabelProps={{ shrink: true }}
                size="small"
              />
              <DateField
                label="End Date"
                type="date"
                value={endDate || ''}
                onChange={(e) => setEndDate(e.target.value)}
                InputLabelProps={{ shrink: true }}
                size="small"
              />
              <Tooltip title="Apply Filter">
                <IconButton color="primary" onClick={applyFilter}>
                  <ArrowForward />
                </IconButton>
              </Tooltip>
              <Tooltip title="Reset Filters">
                <IconButton color="secondary" onClick={resetFilters}>
                  <Assignment />
                </IconButton>
              </Tooltip>
            </Box>
          )}
        </Box>
        {filter && filterError && (
          <Typography variant="body2" color="error" sx={{ mb: 2 }}>
            {filterError}
          </Typography>
        )}
        {loading ? (
          <Typography variant="body1">Loading...</Typography>
        ) : error ? (
          <Typography variant="body1" color="error">
            {error}
          </Typography>
        ) : data.length === 0 ? (
          <Typography variant="body1">No data found</Typography>
        ) : (
          <List>
            {Array.isArray(data) &&
              data.map((booking) => (
                <ListItem
                  key={booking._id}
                  sx={{
                    paddingLeft: 0,
                    paddingRight: 0,
                    borderBottom: '1px solid #eee',
                  }}
                >
                  <ListItemAvatar>
                    <Avatar>
                      <Assignment />
                    </Avatar>
                  </ListItemAvatar>
                  <ListItemText
                    primary={`Booking ID: ${booking.bookingId}`}
                    secondary={`Date: ${new Date(
                      booking.date
                    ).toLocaleDateString()} | Status: ${booking.status}`}
                  />
                  <Button
                    variant="contained"
                    size="small"
                    endIcon={<ArrowForward />}
                    onClick={() => navigate(`/bookings/${booking._id}`)}
                  >
                    View
                  </Button>
                </ListItem>
              ))}
          </List>
        )}
      </CardContent>
    </Card>
  );
};
