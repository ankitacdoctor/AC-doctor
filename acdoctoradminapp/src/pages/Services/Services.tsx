import React, { useEffect, useState } from 'react';
import withComponentAuth from '../../hoc/withComponentAuth';
import { Box, Divider, Typography } from '@mui/material';
import { SmartFilter } from '../../components/common/SmartFilter';
import { CreateTableHeader } from '../../components/common/TableHeader';
import { headerServicesTable } from '../../utils/constants';
import { GETServices } from '../../services/service';
import Pagination from '../../components/atoms/Pagination';
import { ServiceList } from '../../components/ui/list/Service';
import { IService } from '../../utils/entities/interface';
import { useNavigate } from 'react-router-dom';
import { debounce } from '../../utils/helper';

const ServiceManagement = () => {
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [Services, setServices] = useState<IService[]>([]);
  const [totalServices, setTotalServices] = useState(0);
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState<string | undefined>(undefined);

  useEffect(() => {
    fetchServices(page, rowsPerPage, searchQuery);
  }, [page, rowsPerPage, searchQuery]);

  // Fetch users from API
  const fetchServices = async (
    page: number,
    limit: number,
    searchQuery?: string,
    sort?: 'ASC' | 'DESC'
  ) => {
    try {
      setIsLoading(true);
      const response = await GETServices({
        page,
        limit,
        searchQuery,
        sortOrder: sort,
      });

      setServices(response.data); // Set the user data from the API
      setTotalServices(response.count); // Set the total number of users
    } catch (error) {
      console.error('Failed to fetch users:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleChangePage = (event: any, newPage: number) => {
    setPage(newPage + 1);
  };

  const handleChangeRowsPerPage = (event: any) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(1);
  };

  const refeshList = () => {
    fetchServices(page, rowsPerPage, searchQuery);
  };

  const handleSaveRefresh = () => {
    refeshList();
  };

  // Debounced search handler
  const handleSearchRefresh = debounce((search: string) => {
    setSearchQuery(search); // Update the search query state
    setPage(1); // Reset to the first page for a new search
  }, 500); // 500ms delay before search executes

  const handleFilterRefresh = () => {
    console.log('FILTER HAPPENED');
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
      <SmartFilter
        title="Services"
        createFilter={['SEARCH', 'ADD']}
        filterHeader={'Filter Services'}
        addHeader={'Add Services'}
        onNavigate={() => navigate('/manage/services/create')}
        onSaved={handleSaveRefresh}
        addDrawerSize="lg"
        onFiltered={handleFilterRefresh}
        onSearch={handleSearchRefresh}
      />

      <Divider sx={{ marginBottom: 3 }} />
      {/* <CreateTableHeader tableCell={headerServicesTable} /> */}
      <Box
        sx={{
          height: '100%',
          maxHeight: '100%',
          overflowY: 'scroll',
          scrollbarWidth: 'none',
        }}
      >
        {Services.length <= 0 && !isLoading ? (
          <Typography textAlign={'center'} marginTop={'20%'}>
            No Services Found
          </Typography>
        ) : (
          <ServiceList
            headerCells={headerServicesTable}
            services={Services}
            isLoading={isLoading}
          />
        )}
      </Box>
      <Box display={'block'} bottom={0} right={0}>
        <Pagination
          count={totalServices}
          page={page - 1}
          rowsPerPage={rowsPerPage}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </Box>
    </Box>
  );
};

export default withComponentAuth(ServiceManagement);
