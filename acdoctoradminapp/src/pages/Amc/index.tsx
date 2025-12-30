// import React, { useEffect, useState } from 'react';
// import withComponentAuth from '../../hoc/withComponentAuth';
// import { Box, Typography } from '@mui/material';
// import { SmartFilter } from '../../components/common/SmartFilter';
// import { CreateTableHeader } from '../../components/common/TableHeader';
// import { headerAmcRequestsTable } from '../../utils/constants';
// import Pagination from '../../components/atoms/Pagination';
// import { IAMCRequest } from '../../utils/entities/interface';
// import { debounce } from '../../utils/helper';
// import { GETAmcRequests } from '../../services/requests';
// import { AmcRequests } from '../../components/ui/list/AmcRequests';

// const ManageAMC = () => {
//   const [page, setPage] = useState<number>(1);
//   const [rowsPerPage, setRowsPerPage] = useState(10);
//   const [requests, setRequests] = useState<IAMCRequest[]>([]);
//   const [totalRequests, setTotalRequest] = useState(0);
//   const [searchQuery, setSearchQuery] = useState<string | undefined>(undefined);
//   const [sort, setSort] = useState<'ASC' | 'DESC'>('ASC');
//   const [isLoading, setIsLoading] = useState(false);

//   useEffect(() => {
//     fetchTechnician(page, rowsPerPage, searchQuery, sort);
//   }, [page, rowsPerPage, searchQuery, sort]);

//   const fetchTechnician = async (
//     page: number,
//     limit: number,
//     searchQuery?: string,
//     sort?: 'ASC' | 'DESC'
//   ) => {
//     try {
//       setIsLoading(true);
//       const response = await GETAmcRequests({
//         page,
//         limit,
//         searchQuery,
//         sortOrder: sort,
//       });

//       setRequests(response.data); // Set technician data from the API
//       setTotalRequest(response.count); // Set the total number of technicians
//     } catch (error) {
//       console.error('Failed to fetch technicians:', error);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleChangePage = (event: any, newPage: number) => {
//     setPage(newPage + 1); // API expects 1-based page index
//   };

//   const handleChangeRowsPerPage = (
//     event: React.ChangeEvent<HTMLInputElement>
//   ) => {
//     setRowsPerPage(parseInt(event.target.value, 10));
//     setPage(1); // Reset to the first page when rows per page changes
//   };

//   const refreshList = () => {
//     fetchTechnician(page, rowsPerPage, searchQuery, sort);
//   };

//   const handleSaveRefresh = () => {
//     refreshList();
//   };

//   const handleFilterRefresh = () => {
//     console.log('FILTER HAPPENED');
//   };

//   // Debounced search handler
//   const handleSearchRefresh = debounce((search: string) => {
//     setSearchQuery(search); // Update the search query state
//     setPage(1); // Reset to the first page for a new search
//   }, 500); // 500ms delay before search executes

//   const handleSortRefresh = () => {
//     setSort(sort === 'ASC' ? 'DESC' : 'ASC');
//     refreshList();
//   };

//   return (
//     <Box
//       sx={{
//         display: 'flex',
//         flexDirection: 'column',
//         p: 1,
//         height: '100%',
//         maxHeight: '100%',
//       }}
//     >
//       <Box marginBottom={'10px'}>
//         <SmartFilter
//           title="Amc Leads"
//           createFilter={['SEARCH']}
//           filterHeader={'Filter Technicians'}
//           addHeader={'Add Technician'}
//           onSaved={handleSaveRefresh}
//           onFiltered={handleFilterRefresh}
//           onSearch={handleSearchRefresh}
//           onSort={handleSortRefresh}
//         />
//       </Box>

//       <CreateTableHeader tableCell={headerAmcRequestsTable} />

//       <Box
//         sx={{
//           height: '100%',
//           maxHeight: '100%',
//           overflowY: 'scroll',
//           scrollbarWidth: 'none',
//         }}
//       >
//         {requests.length <= 0 && !isLoading ? (
//           <Typography textAlign={'center'} marginTop={'20%'}>
//             No Requests Found
//           </Typography>
//         ) : (
//           <AmcRequests
//             requests={requests}
//             isLoading={isLoading}
//             onUpdate={refreshList}
//           />
//         )}
//       </Box>

//       <Box display={'block'} bottom={0} right={0}>
//         <Pagination
//           count={totalRequests}
//           page={page - 1}
//           rowsPerPage={rowsPerPage}
//           onPageChange={handleChangePage}
//           onRowsPerPageChange={handleChangeRowsPerPage}
//         />
//       </Box>
//     </Box>
//   );
// };
// export default withComponentAuth(ManageAMC);

import React, { useEffect, useState } from 'react';
import withComponentAuth from '../../hoc/withComponentAuth';
import { Box, Typography } from '@mui/material';
import { SmartFilter } from '../../components/common/SmartFilter';
import { CreateTableHeader } from '../../components/common/TableHeader';
import { headerAmcRequestsTable } from '../../utils/constants';
import Pagination from '../../components/atoms/Pagination';
import { IAMCRequest } from '../../utils/entities/interface';
import { debounce } from '../../utils/helper';
import { GETAmcRequests } from '../../services/requests';
import { AmcRequests } from '../../components/ui/list/AmcRequests';

const ManageAMC = () => {
  const [page, setPage] = useState<number>(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [requests, setRequests] = useState<IAMCRequest[]>([]); // ✅ Default empty array
  const [totalRequests, setTotalRequest] = useState(0);
  const [searchQuery, setSearchQuery] = useState<string | undefined>(undefined);
  const [sort, setSort] = useState<'ASC' | 'DESC'>('ASC');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    fetchTechnician(page, rowsPerPage, searchQuery, sort);
  }, [page, rowsPerPage, searchQuery, sort]);

  const fetchTechnician = async (
    page: number,
    limit: number,
    searchQuery?: string,
    sort?: 'ASC' | 'DESC'
  ) => {
    try {
      setIsLoading(true);
      const response = await GETAmcRequests({
        page,
        limit,
        searchQuery,
        sortOrder: sort,
      });

      // ✅ Ensure response.data is always an array
      setRequests(response?.data || []);
      setTotalRequest(response?.count || 0);
    } catch (error) {
      console.error('Failed to fetch technicians:', error);
      // ✅ Set empty array on error
      setRequests([]);
      setTotalRequest(0);
    } finally {
      setIsLoading(false);
    }
  };

  const handleChangePage = (event: any, newPage: number) => {
    setPage(newPage + 1);
  };

  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(1);
  };

  const refreshList = () => {
    fetchTechnician(page, rowsPerPage, searchQuery, sort);
  };

  const handleSaveRefresh = () => {
    refreshList();
  };

  const handleFilterRefresh = () => {
    console.log('FILTER HAPPENED');
  };

  const handleSearchRefresh = debounce((search: string) => {
    setSearchQuery(search);
    setPage(1);
  }, 500);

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
          title="Amc Leads"
          createFilter={['SEARCH']}
          filterHeader={'Filter Technicians'}
          addHeader={'Add Technician'}
          onSaved={handleSaveRefresh}
          onFiltered={handleFilterRefresh}
          onSearch={handleSearchRefresh}
          onSort={handleSortRefresh}
        />
      </Box>

      <CreateTableHeader tableCell={headerAmcRequestsTable} />

      <Box
        sx={{
          height: '100%',
          maxHeight: '100%',
          overflowY: 'scroll',
          scrollbarWidth: 'none',
        }}
      >
        {/* ✅ Fixed: Add optional chaining or array check */}
        {(!requests || requests.length <= 0) && !isLoading ? (
          <Typography textAlign={'center'} marginTop={'20%'}>
            No Requests Found
          </Typography>
        ) : (
          <AmcRequests
            requests={requests || []} // ✅ Pass empty array if undefined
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
export default withComponentAuth(ManageAMC);
