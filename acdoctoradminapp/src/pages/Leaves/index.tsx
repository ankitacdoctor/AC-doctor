import React, { useEffect, useState } from 'react';
import { Box, Divider, Tab, Tabs, Typography } from '@mui/material';
import withComponentAuth from '../../hoc/withComponentAuth';
import { SmartFilter } from '../../components/common/SmartFilter';
import { CreateTableHeader } from '../../components/common/TableHeader';
import { headerBookingTable, headerLeavesTable } from '../../utils/constants';
import { BookingList } from '../../components/ui/list/Bookings';
import Pagination from '../../components/atoms/Pagination';
import { useNavigate } from 'react-router-dom';
import { GETBookings } from '../../services/booking';
import { IBooking } from '../../utils/entities/interface';
import { debounce } from '../../utils/helper';
import DateFilterComp, {
  DateFilterData,
} from '../../components/ui/filters/enquiry';
import { GETLeaves, ILeave, PATCHLeaveStatus } from '../../services/leave';
import { LeaveList } from '../../components/ui/list/Leave';
import useSnackbar from '../../hooks/useSnackbar';
import AddLeaveRequestForm from '../../components/ui/add/leave';

const LeavesandHolidaysComp = () => {
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [leaves, setLeaves] = useState<ILeave[]>([]);
  const [totalLeaves, setTotalLeaves] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState<string | undefined>('');
  const [sort, setSort] = useState<'ASC' | 'DESC'>('ASC');
  const [tabValue, setTabValue] = useState<string>('ALL');
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const [filterFlag, setFilterFlag] = useState<boolean>(false);
  const { showSnackbar, SnackbarComponent, resetSnackbar } = useSnackbar();
  const navigate = useNavigate();

  const fetchLeaves = async (
    page: number,
    limit: number,
    searchQuery?: string,
    sort?: 'ASC' | 'DESC',
    leaveType?: string,
    startDate?: Date | null,
    endDate?: Date | null
  ) => {
    try {
      setIsLoading(true);
      const response = await GETLeaves({
        page,
        limit,
        searchQuery,
        sortOrder: sort,
        leaveType,
        startDate,
        endDate,
      });
      setLeaves(response.data);
      setTotalLeaves(response.count);
    } catch (error) {
      console.error('Failed to fetch bookings:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const { startDate, endDate } = getDateRange(tabValue);
    !filterFlag &&
      fetchLeaves(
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
      fetchLeaves(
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
    fetchLeaves(
      page,
      rowsPerPage,
      searchQuery,
      sort,
      GetTabFilter(tabValue),
      startDate,
      endDate
    );
  };

  const handleSaveRefresh = () => {
    reloadDefaultList();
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

  const handleOpenManageDrawer = async (id: string, action: string) => {
    if (action === 'VIEW') {
      navigate(`/admin/technician/${id}/leave-details`);
    } else if (action === 'APPROVED' || action === 'REJECTED') {
      try {
        await PATCHLeaveStatus(id, action);
        reloadDefaultList(); // Central fetch
        showSnackbar(`Leave ${action.toLowerCase()} successfully`, 'success');
      } catch (err: any) {
        showSnackbar(err?.message || 'Action failed', 'error');
      }
    }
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
        {SnackbarComponent}

        <Box marginBottom={'10px'}>
          <SmartFilter
            title="Leaves"
            createFilter={['SEARCH', 'FILTER', 'ADD']}
            filterHeader={'Filter Services'}
            addbuttontitle="Request Leave"
            addHeader={'Request Leave'}
            addElement={<AddLeaveRequestForm />}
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
            // onNavigate={handleAdd}
            onSaved={handleSaveRefresh}
            onSearch={handleSearchRefresh}
            onFiltered={handleFilterRefresh}
            addDrawerSize="md"
          />
        </Box>
        <Divider />
        <Box display="flex" justifyContent="center" width="100%" my={2}>
          <Tabs value={tabValue} onChange={handleTabChange} sx={tabStyles}>
            <Tab value="ALL" label="All Requests" />
            <Tab value="SICK_LEAVE" label="Sick Leave" />
            <Tab value="CASUAL_LEAVE" label="Casual Leave" />
            <Tab value="PAID_LEAVE" label="Paid Leave" />
          </Tabs>
        </Box>

        {/* <CreateTableHeader tableCell={headerLeavesTable} /> */}
        <Box
          sx={{
            height: '100%',
            maxHeight: '100%',
            overflowY: 'scroll',
            scrollbarWidth: 'none',
          }}
        >
          {totalLeaves <= 0 && !isLoading ? (
            <Typography textAlign={'center'} marginTop={'20%'}>
              No Leave Request Found
            </Typography>
          ) : (
            <LeaveList
              Leaves={leaves}
              headerCells={headerLeavesTable}
              isLoading={isLoading}
              onManageClick={handleOpenManageDrawer}
            />
          )}
        </Box>
        <Box display={'block'} bottom={0} right={0}>
          <Pagination
            count={totalLeaves}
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

export default withComponentAuth(LeavesandHolidaysComp);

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
      return 'SICK_LEAVE,CASUAL_LEAVE,PAID_LEAVE';
    case 'SICK_LEAVE':
      return 'SICK_LEAVE';
    case 'CASUAL_LEAVE':
      return 'CASUAL_LEAVE';
    case 'PAID_LEAVE':
      return 'PAID_LEAVE';
  }
};
