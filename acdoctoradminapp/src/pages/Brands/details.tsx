import React, { useState, useEffect } from 'react';
import { Typography, Box, Divider, Tabs, Tab } from '@mui/material';
import { IBrand, ErrorCode } from '../../utils/entities/interface';
import { SmartFilter } from '../../components/common/SmartFilter';
import Pagination from '../../components/atoms/Pagination';
import { useLocation, useParams } from 'react-router-dom';
import { GETErrorCodes } from '../../services/brands';
import { debounce } from '../../utils/helper';
import { CreateTableHeader } from '../../components/common/TableHeader';
import { headerErrorCodesTable } from '../../utils/constants';
import { ErrorCodeList } from '../../components/ui/list/ErrorCodes';
import { CreateErrorCodeComp } from '../../components/ui/add/errorcode';
import withComponentAuth from '../../hoc/withComponentAuth';
import ErrorcodeFilter from '../../components/ui/filters/errorcode';
import { AddEditErrorcodeModal } from '../../components/ui/add/errorcodeModal';

const ManageBrand = () => {
  const { brandId } = useParams();
  const location = useLocation();
  const { brandName } = location.state || {};
  const [page, setPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [searchQuery, setSearchQuery] = useState<string | undefined>(undefined);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [sort, setSort] = useState<'ASC' | 'DESC'>('ASC');
  const [isLoading, setIsLoading] = useState(true);
  const [appliedFilter, setAppliedFilter] = useState<string | null>(null);
  const [filterFlag, setFilterFlag] = useState<boolean>(false);
  const [errorCodes, setErrorCodes] = useState<ErrorCode[]>([]);
  const [tabValue, setTabValue] = useState<string>('SPLIT');
  const [openAddModal, setOpenAddModal] = useState<boolean>(false);
  useEffect(() => {
    if (brandId && !filterFlag) {
      fetchErrorCodes(brandId, page, rowsPerPage, searchQuery);
    }
  }, [page, rowsPerPage, searchQuery, sort, tabValue]);

  console.log('location', location);
  useEffect(() => {
    if (brandId && filterFlag) {
      fetchErrorCodes(
        brandId,
        page,
        rowsPerPage,
        searchQuery,
        appliedFilter as string
      );
    }
  }, [page, rowsPerPage, searchQuery, sort, appliedFilter, tabValue]);

  const fetchErrorCodes = async (
    brandId: string,
    page: number,
    limit: number,
    searchQuery?: string,
    category?: string
  ) => {
    try {
      setIsLoading(true);
      const response = await GETErrorCodes({
        page,
        limit,
        searchQuery,
        sortOrder: sort,
        brandId,
        category,
        acType: tabValue,
      });
      setErrorCodes(response.data); // Set the user data from the API
      setTotalCount(response.count); // Set the total number of users
    } catch (error) {
      console.error('Failed to fetch users:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleChangePage = (event: any, newPage: number) => {
    setPage(newPage + 1); // API expects 1-based page index
  };

  const handleChangeRowsPerPage = (event: any) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(1); // Reset to the first page when rows per page changes
  };

  const refeshList = () => {
    if (!brandId) return;
    fetchErrorCodes(brandId, page, rowsPerPage, searchQuery);
  };

  const handleSaveRefresh = () => {
    refeshList();
  };

  // Debounced search handler
  const handleSearchRefresh = debounce((search: string) => {
    setSearchQuery(search); // Update the search query state
    setPage(1); // Reset to the first page for new search
  }, 500); // 500ms delay before search executes

  const handleFilterRefresh = (filter: any) => {
    console.log('FILTER HAPPENED', filter);
    if (filter && filter.category) {
      setFilterFlag(true);
      setAppliedFilter(filter.category);
    }
  };

  const handleSortRefresh = () => {
    setSort(sort == 'ASC' ? 'DESC' : 'ASC');
    refeshList();
  };

  const handleresetFilter = () => {
    setAppliedFilter(null);
    setFilterFlag(true);
    refeshList();
  };

  const handleTabChange = (event: any, newValue: string) => {
    setFilterFlag(false);
    setAppliedFilter(null);
    setTabValue(newValue);
    setPage(1);
  };

  const handleAddModal = () => {
    setOpenAddModal(true);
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
      {/* <Backdoor title={brandName} /> */}
      {/* <Divider /> */}
      <SmartFilter
        title={`${brandName} Errorcodes`}
        addHeader="Add ErrorCode"
        addbuttontitle="Add Errorcode"
        filterHeader={'Filter Errorcodes'}
        createFilter={['SEARCH', 'ADD', 'FILTER']}
        filterElement={
          <ErrorcodeFilter
            onResetFilter={handleresetFilter}
            category={appliedFilter}
          />
        }
        onSearch={handleSearchRefresh}
        onSaved={handleSaveRefresh}
        addDrawerSize="md"
        onFiltered={handleFilterRefresh}
        onNavigate={handleAddModal}
      />{' '}
      <Divider />
      {brandId && (
        <AddEditErrorcodeModal
          open={openAddModal}
          brandId={brandId}
          onClose={() => setOpenAddModal(false)}
          onSaved={() => {
            handleSaveRefresh();
            setOpenAddModal(false);
          }}
        />
      )}
      <Box
        display="flex"
        justifyContent="center"
        width="100%"
        my={2}
        // border={'1px solid red'}
      >
        <Tabs value={tabValue} onChange={handleTabChange} sx={tabStyles}>
          <Tab value={'SPLIT'} label="Split AC" />
          <Tab value={'WINDOW'} label="Window AC" />
          <Tab value={'CASSETTE'} label="Cassette AC" />
          <Tab value={'CONCEALED'} label="Concealed AC" />
          <Tab value={'VRVVRF'} label="Vrv/vrf AC" />
          <Tab value={'DUCTED'} label="Ducted AC" />
          <Tab value={'TOWER'} label="Tower AC" />
        </Tabs>
      </Box>
      {/* Error Codes Section */}
      {/* <CreateTableHeader tableCell={headerErrorCodesTable} /> */}
      <Box
        sx={{
          height: '100%',
          maxHeight: '100%',
          overflowY: 'scroll',
          scrollbarWidth: 'none',
        }}
      >
        {errorCodes.length <= 0 && !isLoading ? (
          <Typography textAlign={'center'} marginTop={'20%'}>
            No Error Codes Found
          </Typography>
        ) : (
          <ErrorCodeList
            ErrorCodes={errorCodes}
            onUpdate={refeshList}
            isLoading={isLoading}
            headerCells={headerErrorCodesTable}
            brand={{ name: brandName, brandId: brandId }}
          />
        )}
      </Box>
      {/* Pagination */}
      <Box display={'block'} bottom={0} right={0}>
        <Pagination
          count={totalCount} // Use totalUsers from API response
          page={page - 1} // Convert 1-based to 0-based page index for the pagination component
          rowsPerPage={rowsPerPage}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </Box>
    </Box>
  );
};

const tabStyles = {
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
    padding: '10px 50px',
    minWidth: 'unset',
  },
  '& .Mui-selected': {
    // Red background for selected tab
    color: '#fff !important',
    borderRadius: '8px',
    backgroundColor: '#d32f2f',
  },
};

export default withComponentAuth(ManageBrand);
