import React, { useEffect, useState } from 'react';
import withComponentAuth from '../../hoc/withComponentAuth';
import { Box, Typography } from '@mui/material';
import { SmartFilter } from '../../components/common/SmartFilter';
import { CreateTableHeader } from '../../components/common/TableHeader';
import { headerFreeConsultancyRequestTable } from '../../utils/constants';
import Pagination from '../../components/atoms/Pagination';

import { IFreeConsultancyRequest } from '../../utils/entities/interface';
import { debounce } from '../../utils/helper';

import { GETConsultancyRequests } from '../../services/consultancy';
import { ConsultancyRequests } from '../../components/ui/list/Consultancy';

const ManageFreeConsultancy = () => {
  const [page, setPage] = useState<number>(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [requests, setRequests] = useState<IFreeConsultancyRequest[]>([]);
  const [totalRequests, setTotalRequest] = useState(0);
  const [searchQuery, setSearchQuery] = useState<string | undefined>(undefined);
  const [sort, setSort] = useState<'ASC' | 'DESC'>('ASC');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    fetchRequests(page, rowsPerPage, searchQuery, sort);
  }, [page, rowsPerPage, searchQuery, sort]);

  const fetchRequests = async (
    page: number,
    limit: number,
    searchQuery?: string,
    sort?: 'ASC' | 'DESC'
  ) => {
    try {
      setIsLoading(true);
      const response = await GETConsultancyRequests({
        page,
        limit,
        searchQuery,
        sortOrder: sort,
      });

      setRequests(response.data); // Set technician data from the API
      setTotalRequest(response.count); // Set the total number of technicians
    } catch (error) {
      console.error('Failed to fetch technicians:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleChangePage = (event: any, newPage: number) => {
    setPage(newPage + 1); // API expects 1-based page index
  };

  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(1); // Reset to the first page when rows per page changes
  };

  const refreshList = () => {
    fetchRequests(page, rowsPerPage, searchQuery, sort);
  };

  const handleSaveRefresh = () => {
    refreshList();
  };

  const handleFilterRefresh = () => {
    console.log('FILTER HAPPENED');
  };

  // Debounced search handler
  const handleSearchRefresh = debounce((search: string) => {
    setSearchQuery(search); // Update the search query state
    setPage(1); // Reset to the first page for a new search
  }, 500); // 500ms delay before search executes

  const handleSortRefresh = () => {
    setSort(sort === 'ASC' ? 'DESC' : 'ASC');
    refreshList();
  };

  return (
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
          title="Free Consultancy"
          createFilter={['SEARCH']}
          filterHeader={'Filter Technicians'}
          addHeader={'Add Technician'}
          onSaved={handleSaveRefresh}
          onFiltered={handleFilterRefresh}
          onSearch={handleSearchRefresh}
          onSort={handleSortRefresh}
        />
      </Box>

      <CreateTableHeader tableCell={headerFreeConsultancyRequestTable} />

      <Box
        sx={{
          height: '100%',
          maxHeight: '100%',
          overflowY: 'scroll',
          scrollbarWidth: 'none',
        }}
      >
        {requests.length <= 0 && !isLoading ? (
          <Typography textAlign={'center'} marginTop={'20%'}>
            No Requests Found
          </Typography>
        ) : (
          <ConsultancyRequests
            requests={requests}
            isLoading={isLoading}
            onUpdate={refreshList}
          />
        )}
      </Box>

      <Box display={'block'} bottom={0} right={0}>
        <Pagination
          count={totalRequests}
          page={page - 1}
          rowsPerPage={rowsPerPage}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </Box>
    </Box>
  );
};
export default withComponentAuth(ManageFreeConsultancy);
