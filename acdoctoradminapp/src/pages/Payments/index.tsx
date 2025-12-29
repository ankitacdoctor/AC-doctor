import React, { useEffect, useState } from 'react';
import { Box, Divider, Tab, Tabs, Typography } from '@mui/material';
import withComponentAuth from '../../hoc/withComponentAuth';
import { SmartFilter } from '../../components/common/SmartFilter';
import { CreateTableHeader } from '../../components/common/TableHeader';
import { headerBookingTable, headerPaymentTable } from '../../utils/constants';
import { BookingList } from '../../components/ui/list/Bookings';
import Pagination from '../../components/atoms/Pagination';
import { useLocation, useNavigate } from 'react-router-dom';
import { GETBookings } from '../../services/booking';
import { IBooking } from '../../utils/entities/interface';
import { debounce } from '../../utils/helper';
import { PaymentsList } from '../../components/ui/list/Payments';

const PaymentComp = () => {
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [bookings, setBookings] = useState<IBooking[]>([]);
  const [totalbooking, setTotalBookings] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState<string | undefined>('');
  const [sort, setSort] = useState<'ASC' | 'DESC'>('ASC');
  const navigate = useNavigate();

  const fetchBookings = async (
    page: number,
    limit: number,
    searchQuery?: string,
    sort?: 'ASC' | 'DESC'
  ) => {
    try {
      setIsLoading(true);
      const response = await GETBookings({
        page,
        limit,
        searchQuery,
        sortOrder: sort,
        status: 'PAYMENT_PENDING',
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
    fetchBookings(page, rowsPerPage, searchQuery, sort);
  }, [page, rowsPerPage, searchQuery, sort]);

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
        <SmartFilter
          title="Payments"
          createFilter={['SEARCH']}
          filterHeader={'Filter Services'}
          addHeader={'Add Services'}
          onSearch={handleSearchRefresh}
          addDrawerSize="md"
        />
        <Divider sx={{ marginBottom: 3 }} />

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
              No Pending Payments Found
            </Typography>
          ) : (
            <PaymentsList
              Bookings={bookings}
              isLoading={isLoading}
              headerCells={headerPaymentTable}
              onManageClick={handleOpenManageDrawer}
              onlyview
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

export default withComponentAuth(PaymentComp);
