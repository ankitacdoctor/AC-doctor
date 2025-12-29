import React, { useState, useEffect } from 'react';
import { Button, Box, Typography } from '@mui/material';
import useSnackbar from '../../../hooks/useSnackbar'; // Custom hook for Snackbar
import { DateField } from '../../../pages/Booking/Details';
import { PrimaryButton, SecondaryButton } from '../../atoms/Button';

export interface DateFilterData {
  startDate: string | null;
  endDate: string | null;
  filterType: string; // for example 'TODAY', 'OPEN_CALLS', or 'CUSTOM'
}

const DateFilterComp = ({
  onFiltered,
  onResetFilter,
  handleDrawerClose,
  tabValue,
  startDate,
  endDate,
}: any) => {
  const { showSnackbar, SnackbarComponent } = useSnackbar(); // Using custom hook for Snackbar
  const [filterData, setFilterData] = useState<DateFilterData>({
    startDate: startDate ? startDate : null,
    endDate: endDate ? endDate : null,
    filterType: tabValue, // Default filter type is 'ALL'
  });

  useEffect(() => {
    setFilterData({
      startDate: startDate,
      endDate: endDate,
      filterType: tabValue,
    });
  }, [startDate, endDate, tabValue]);

  console.log('filterData', filterData);
  // Calculate today's date
  const today = new Date().toISOString().split('T')[0]; // Format: "YYYY-MM-DD"

  // Calculate the previous day for the "OPEN_CALLS" tab (yesterday)
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1); // Subtract one day
  const previousDate = yesterday.toISOString().split('T')[0]; // Format: "YYYY-MM-DD"

  useEffect(() => {
    if (tabValue === 'TODAY') {
      // Set start and end date to today when the tabValue is 'TODAY'
      setFilterData({
        startDate: today,
        endDate: today,
        filterType: 'TODAY',
      });
    } else if (tabValue === 'OPEN_CALLS') {
      // Set both start and end date to the previous day for 'OPEN_CALLS'
      setFilterData({
        startDate: previousDate,
        endDate: previousDate,
        filterType: 'OPEN_CALLS',
      });
    }
  }, [tabValue, today, previousDate]);

  // Handle form input change (start date, end date, filter type)
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFilterData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle form submit (applying the filter)
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (filterData.filterType === 'TODAY') return;
    if (filterData.filterType === 'OPEN_CALLS' && !filterData.endDate) {
      showSnackbar(
        'You Should Have At least EndDate to Filter OpenCalls',
        'warning'
      );
      return;
    }
    if (
      filterData.filterType !== 'TODAY' &&
      filterData.filterType !== 'OPEN_CALLS' &&
      !filterData.startDate &&
      !filterData.endDate
    ) {
      showSnackbar('Must Provide Start and End Date to Filter', 'warning');
      return;
    }
    if (
      filterData.startDate &&
      filterData.endDate &&
      new Date(filterData.startDate) > new Date(filterData.endDate)
    ) {
      showSnackbar('Start date cannot be greater than end date', 'warning');
      return;
    }
    onFiltered(filterData);
    handleDrawerClose();
  };

  // Handle form reset
  const handleReset = () => {
    setFilterData({
      startDate: null,
      endDate: null,
      filterType: 'ALL',
    });
    onResetFilter();
  };

  // Display warning if the end date is invalid for 'OPEN_CALLS'
  const maxEndDate =
    tabValue === 'OPEN_CALLS'
      ? new Date(new Date().setDate(new Date().getDate() - 1))
      : null;
  const isEndDateInvalid =
    tabValue === 'OPEN_CALLS' &&
    filterData.endDate &&
    new Date(filterData.endDate) > (maxEndDate || new Date());

  useEffect(() => {
    if (isEndDateInvalid) {
      showSnackbar(
        'End date cannot be today or later for OPEN_CALLS',
        'warning'
      );
    }
  }, [isEndDateInvalid, showSnackbar]);

  return (
    <Box sx={{ flex: 1 }}>
      {SnackbarComponent}
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {/* Start Date Field */}
        <DateField
          name="startDate"
          label="Start Date"
          type="date"
          value={filterData.startDate || ''}
          onChange={handleChange}
          InputLabelProps={{
            shrink: true,
          }}
          fullWidth
          variant="outlined"
          disabled={tabValue === 'TODAY'} // Disable for 'TODAY'
          inputProps={{
            min: filterData.endDate || '1900-01-01', // Allow selecting from January 1, 1900
          }}
        />

        {/* End Date Field */}
        <DateField
          name="endDate"
          label="End Date"
          type="date"
          value={filterData.endDate || ''}
          onChange={handleChange}
          InputLabelProps={{
            shrink: true,
          }}
          fullWidth
          variant="outlined"
          disabled={tabValue === 'TODAY'} // Disable for 'TODAY'
          inputProps={{
            max: maxEndDate
              ? maxEndDate.toISOString().split('T')[0]
              : undefined, // Set max date for 'OPEN_CALLS'
            min: '1900-01-01', // Allow selecting from January 1, 1900
          }}
        />

        {isEndDateInvalid && (
          <Typography color="warning.main" variant="body2">
            End date cannot be today or later for OPEN_CALLS.
          </Typography>
        )}

        {filterData.startDate &&
          filterData.endDate &&
          new Date(filterData.startDate) > new Date(filterData.endDate) && (
            <Typography color="warning.main" variant="body2">
              Start date cannot be greater than end date.
            </Typography>
          )}

        <Box sx={{ display: 'flex', gap: 2, mt: 3 }}>
          <SecondaryButton
            title="Reset"
            onClick={handleReset}
            disabled={tabValue === 'TODAY'}
          />
          <PrimaryButton
            title="Apply Filter"
            onClick={handleSubmit}
            disabled={tabValue === 'TODAY'}
          />
        </Box>
      </Box>
    </Box>
  );
};

export default DateFilterComp;
