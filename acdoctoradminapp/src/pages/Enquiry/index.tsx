import React, { useEffect, useState } from 'react';
import { Box, Divider, Tab, Tabs, Typography } from '@mui/material';
import withComponentAuth from '../../hoc/withComponentAuth';
import { SmartFilter } from '../../components/common/SmartFilter';
import { CreateTableHeader } from '../../components/common/TableHeader';
import { headerBookingTable } from '../../utils/constants';
import { BookingList } from '../../components/ui/list/Bookings';
import Pagination from '../../components/atoms/Pagination';
import { useNavigate } from 'react-router-dom';
import { GETBookings } from '../../services/booking';
import { IBooking } from '../../utils/entities/interface';
import { debounce } from '../../utils/helper';
import DateFilterComp, {
  DateFilterData,
} from '../../components/ui/filters/enquiry';

const EnquiryComp = () => {
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [bookings, setBookings] = useState<IBooking[]>([]);
  const [totalbooking, setTotalBookings] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState<string | undefined>('');
  const [sort, setSort] = useState<'ASC' | 'DESC'>('ASC');
  const [tabValue, setTabValue] = useState<string>('ALL');
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const [filterFlag, setFilterFlag] = useState<boolean>(false);

  const navigate = useNavigate();

  const fetchBookings = async (
    page: number,
    limit: number,
    searchQuery?: string,
    sort?: 'ASC' | 'DESC',
    status?: string,
    startDate?: Date | null,
    endDate?: Date | null
  ) => {
    try {
      setIsLoading(true);
      const response = await GETBookings({
        page,
        limit,
        searchQuery,
        sortOrder: sort,
        status,
        startDate,
        endDate,
      });
      setBookings(response.data);
      setTotalBookings(response.count);
    } catch (error) {
      console.error('Failed to fetch bookings:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const { startDate, endDate } = getDateRange(tabValue);
    !filterFlag &&
      fetchBookings(
        page,
        rowsPerPage,
        searchQuery,
        sort,
        GetTabFilter(tabValue),
        startDate,
        endDate
      );
  }, [page, rowsPerPage, searchQuery, sort, tabValue]);

  useEffect(() => {
    filterFlag &&
      fetchBookings(
        page,
        rowsPerPage,
        searchQuery,
        sort,
        GetTabFilter(tabValue),
        startDate,
        endDate
      );
  }, [startDate, endDate, page, rowsPerPage, searchQuery, sort, tabValue]);

  const reloadDefaultList = () => {
    const { startDate, endDate } = getDateRange(tabValue);
    setStartDate(null);
    setEndDate(null);
    setFilterFlag(false);
    fetchBookings(
      page,
      rowsPerPage,
      searchQuery,
      sort,
      GetTabFilter(tabValue),
      startDate,
      endDate
    );
  };
  const handleChangePage = (event: any, newPage: number) => {
    setPage(newPage + 1); // API expects 1-based page index
  };

  const handleChangeRowsPerPage = (event: any) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(1);
  };

  const handleSearchRefresh = debounce((search: string) => {
    setSearchQuery(search);
    setPage(1);
  }, 500);

  const handleOpenManageDrawer = (id: string | number) => {
    navigate(`/bookings/${id}`);
  };

  const handleTabChange = (event: any, newValue: string) => {
    setFilterFlag(false);
    setStartDate(null);
    setEndDate(null);
    setTabValue(newValue);
    setPage(1);
  };

  const handleAdd = () => {
    navigate(`/bookings/create`);
  };

  const handleFilterRefresh = (Filter: DateFilterData) => {
    if (Filter.startDate && Filter.endDate) {
      setStartDate(new Date(Filter.startDate));
      setEndDate(new Date(Filter.endDate));
      setFilterFlag(true);
    } else if (Filter.startDate) {
      setStartDate(new Date(Filter.startDate));
      setFilterFlag(true);
    } else if (Filter.endDate) {
      setEndDate(new Date(Filter.endDate));
      setFilterFlag(true);
    }
  };

  return (
    <>
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          p: 1,
          height: '100%',
          maxHeight: '100%',
        }}
      >
        <Box marginBottom={'10px'}>
          <SmartFilter
            title="Enquiries"
            createFilter={['SEARCH', 'FILTER', 'ADD']}
            filterHeader={'Filter Services'}
            addHeader={'Add Services'}
            addbuttontitle="Add Booking"
            filterElement={
              <DateFilterComp
                tabValue={tabValue}
                onResetFilter={reloadDefaultList}
                startDate={
                  startDate
                    ? new Date(startDate).toISOString().split('T')[0]
                    : null
                }
                endDate={
                  endDate ? new Date(endDate).toISOString().split('T')[0] : null
                }
              />
            }
            onNavigate={handleAdd}
            onSearch={handleSearchRefresh}
            onFiltered={handleFilterRefresh}
            addDrawerSize="md"
          />
        </Box>
        <Divider />
        <Box display="flex" justifyContent="center" width="100%" my={2}>
          <Tabs value={tabValue} onChange={handleTabChange} sx={tabStyles}>
            <Tab value={'ALL'} label="All Enquiries" />
            <Tab value={'BOOKED'} label="New Enquiries" />
            <Tab value={'TECHNICIAN_ASSIGNED'} label="Technician Assigned" />
            <Tab value={'IN_PROGRESS'} label="In Progress" />
            <Tab value={'OPEN_CALLS'} label="Open Call" />
          </Tabs>
        </Box>

        {/* <CreateTableHeader tableCell={headerBookingTable} /> */}
        <Box
          sx={{
            height: '100%',
            maxHeight: '100%',
            overflowY: 'scroll',
            scrollbarWidth: 'none',
          }}
        >
          {bookings.length <= 0 && !isLoading ? (
            <Typography textAlign={'center'} marginTop={'20%'}>
              No Enquiry Found
            </Typography>
          ) : (
            <BookingList
              headerCells={headerBookingTable}
              bookings={bookings}
              isLoading={isLoading}
              onManageClick={handleOpenManageDrawer}
            />
          )}
        </Box>
        <Box display={'block'} bottom={0} right={0}>
          <Pagination
            count={totalbooking}
            page={page - 1}
            rowsPerPage={rowsPerPage}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
          />
        </Box>
      </Box>
    </>
  );
};

export default withComponentAuth(EnquiryComp);

export const tabStyles = {
  backgroundColor: '#1B1B1B', // Dark background ONLY for tab container
  borderRadius: '8px', // Rounded corners for tab container
  padding: '6px', // Padding for better spacing
  display: 'inline-flex', // Prevent full width stretching
  '& .MuiTabs-flexContainer': {
    justifyContent: 'center', // Center align tabs
  },
  '& .MuiTabs-indicator': {
    display: 'none', // Hide default underline
  },
  '& .MuiTab-root': {
    color: '#fff', // Default text color
    textTransform: 'none',
    fontSize: '14px',
    padding: '10px 16px',
    minWidth: 'unset',
  },
  '& .Mui-selected': {
    // Red background for selected tab
    color: '#fff !important',
    borderRadius: '8px',
    backgroundColor: '#d32f2f',
  },
};

const getDateRange = (tabValue: string) => {
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(today.getDate() - 1);

  switch (tabValue) {
    case 'TODAY':
      return {
        startDate: today, // Returns today's Date object
        endDate: today, // Returns today's Date object
      };
    case 'OPEN_CALLS':
      return {
        startDate: null, // No start date for "Open Calls"
        endDate: yesterday, // Returns yesterday's Date object
      };
    default:
      return { startDate: null, endDate: null }; // No date filter for "ALL" tab
  }
};

const GetTabFilter = (tabValue: string) => {
  switch (tabValue) {
    case 'ALL':
      return 'BOOKED,TECHNICIAN_ASSIGNED,IN_PROGRESS,ASSIGNMENT_PENDING';
    case 'TODAY':
      return 'BOOKED,TECHNICIAN_ASSIGNED,IN_PROGRESS,ASSIGNMENT_PENDING';
    case 'OPEN_CALLS':
      return 'BOOKED,TECHNICIAN_ASSIGNED,IN_PROGRESS,ASSIGNMENT_PENDING';
    case 'BOOKED':
      return 'BOOKED';
    case 'TECHNICIAN_ASSIGNED':
      return 'TECHNICIAN_ASSIGNED';
    case 'IN_PROGRESS':
      return 'IN_PROGRESS';
  }
};
