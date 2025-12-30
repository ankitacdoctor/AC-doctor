// import withComponentAuth from '../../hoc/withComponentAuth';
// import React, { useEffect, useState } from 'react';
// import { Box, Button, Divider, Tab, Tabs, Typography } from '@mui/material';
// import { IBrand } from '../../utils/entities/interface';
// import { debounce } from '../../utils/helper';
// import { SmartFilter } from '../../components/common/SmartFilter';
// import { CreateTableHeader } from '../../components/common/TableHeader';
// import Pagination from '../../components/atoms/Pagination';
// import { headerBrandTable } from '../../utils/constants';
// import {
//   GETBrands,
//   UploadErrorCodeExcel,
//   UploadResponse,
// } from '../../services/brands';
// import { BrandList } from '../../components/ui/list/Brands';
// import AddBrand from '../../components/ui/add/brand';
// import { UploadFile } from '@mui/icons-material';
// import { Link } from 'react-router-dom';
// import useSnackbar from '../../hooks/useSnackbar';
// import { tabStyles } from '../Enquiry';
// import { AddEditBrandModal } from '../../components/ui/add/brandModal';

// const BrandManagement = () => {
//   const [page, setPage] = useState(1); // Starting from page 1
//   const [rowsPerPage, setRowsPerPage] = useState(10);
//   const [brands, setBrands] = useState<IBrand[]>([]);
//   const [totalBrands, setTotalBrands] = useState(0);
//   const [searchQuery, setSearchQuery] = useState<string | undefined>(undefined);
//   const [sort, setSort] = useState<'ASC' | 'DESC'>('ASC');
//   const [isLoading, setIsLoading] = useState(true);
//   const [openAddModal, setOpenAddModal] = useState<boolean>(false);

//   // Fetch users whenever page, rowsPerPage, or searchQuery changes
//   useEffect(() => {
//     fetchBrands(page, rowsPerPage, searchQuery, sort);
//   }, [page, rowsPerPage, searchQuery, sort]);

//   // Fetch users from API
//   const fetchBrands = async (
//     page: number,
//     limit: number,
//     searchQuery?: string,
//     sort?: 'ASC' | 'DESC'
//   ) => {
//     try {
//       setIsLoading(true);
//       const response = await GETBrands({
//         page,
//         limit,
//         searchQuery,
//         sortOrder: sort,
//       });
//       setBrands(response.data); // Set the user data from the API
//       setTotalBrands(response.count); // Set the total number of users
//     } catch (error) {
//       console.error('Failed to fetch users:', error);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleChangePage = (event: any, newPage: number) => {
//     setPage(newPage + 1); // API expects 1-based page index
//   };

//   const handleChangeRowsPerPage = (event: any) => {
//     setRowsPerPage(parseInt(event.target.value, 10));
//     setPage(1); // Reset to the first page when rows per page changes
//   };

//   const refeshList = () => {
//     fetchBrands(page, rowsPerPage, searchQuery);
//   };

//   const handleSaveRefresh = () => {
//     refeshList();
//   };

//   // Debounced search handler
//   const handleSearchRefresh = debounce((search: string) => {
//     setSearchQuery(search); // Update the search query state
//     setPage(1); // Reset to the first page for new search
//   }, 500); // 500ms delay before search executes

//   const handleFilterRefresh = () => {
//     console.log('FILTER HAPPENED');
//   };

//   const handleSortRefresh = () => {
//     setSort(sort == 'ASC' ? 'DESC' : 'ASC');
//     refeshList();
//   };
//   const handleAddModal = () => {
//     setOpenAddModal(true);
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
//       <SmartFilter
//         title="Errorcode"
//         createFilter={['SEARCH', 'ADD', 'UPLOAD']}
//         uploadElement={<UploadBox />}
//         filterHeader={'Filter Users'}
//         addHeader={'Add Brand'}
//         addbuttontitle="Add Brand"
//         onSaved={handleSaveRefresh}
//         onFiltered={handleFilterRefresh}
//         onSearch={handleSearchRefresh}
//         onSort={handleSortRefresh}
//         onUpload={handleSaveRefresh}
//         uploadHeader="Upload here"
//         onNavigate={handleAddModal}
//       />

//       <Divider sx={{ marginBottom: 3 }} />
//       <AddEditBrandModal
//         open={openAddModal}
//         onClose={() => setOpenAddModal(false)}
//         onSaved={() => {
//           handleSaveRefresh();
//           setOpenAddModal(false);
//         }}
//       />
//       {/* <CreateTableHeader tableCell={headerBrandTable} /> */}
//       <Box
//         sx={{
//           height: '100%',
//           maxHeight: '100%',
//           overflowY: 'scroll',
//           scrollbarWidth: 'none',
//         }}
//       >
//         {brands.length <= 0 && !isLoading ? (
//           <Typography textAlign={'center'} marginTop={'20%'}>
//             No Brands Found
//           </Typography>
//         ) : (
//           // <UserList users={users} onUpdate={refeshList} isLoading={isLoading} />
//           <BrandList
//             brands={brands}
//             headerCells={headerBrandTable}
//             isLoading={isLoading}
//             onUpdate={refeshList}
//           />
//         )}
//       </Box>

//       <Box display={'block'} bottom={0} right={0}>
//         <Pagination
//           count={totalBrands} // Use totalUsers from API response
//           page={page - 1} // Convert 1-based to 0-based page index for the pagination component
//           rowsPerPage={rowsPerPage}
//           onPageChange={handleChangePage}
//           onRowsPerPageChange={handleChangeRowsPerPage}
//         />
//       </Box>
//     </Box>
//   );
// };

// export default withComponentAuth(BrandManagement);

// const UploadBox = ({ handleDialogClose }: any) => {
//   const [uploadResponse, setUploadResponse] = useState<UploadResponse | null>(
//     null
//   );
//   const [uploadError, setUploadError] = useState<string | null>(null);
//   const [isUploading, setIsUploading] = useState(false); // Track uploading state
//   const [fileName, setFileName] = useState<string | null>(null); // Track uploaded file name
//   const { SnackbarComponent, showSnackbar } = useSnackbar();

//   const handleFileUpload = async (event: any) => {
//     const file = event.target.files[0];
//     if (!file) return;

//     setFileName(file.name); // Store the file name
//     setIsUploading(true); // Start uploading

//     try {
//       const response = await UploadErrorCodeExcel(file); // Call upload API
//       setUploadResponse(response); // Set successful response
//       setUploadError(null); // Clear any previous errors
//       showSnackbar('Uploaded Successfully', 'success');
//       setTimeout(() => {
//         handleDialogClose();
//       }, 1000);
//     } catch (error: any) {
//       showSnackbar(error.message || 'Something went wrong', 'error');
//       setUploadError(error.message); // Set error message
//       setUploadResponse(null); // Clear any previous successful response
//     } finally {
//       setIsUploading(false); // End uploading state
//     }
//   };

//   return (
//     <Box
//       sx={{
//         display: 'flex',
//         flexDirection: 'column',
//         alignItems: 'center',
//         justifyContent: 'center',
//         border: '2px dashed #3f51b5',
//         borderRadius: '8px',
//         padding: '20px',
//         backgroundColor: '#424242',
//         width: '400px',
//         margin: '20px auto',
//       }}
//     >
//       {SnackbarComponent}
//       <UploadFile sx={{ fontSize: '48px', color: '#3f51b5', mb: 2 }} />
//       <Typography variant="h6" sx={{ mb: 1 }}>
//         {isUploading ? 'Uploading...' : 'Upload Excel Document'}
//       </Typography>

//       <Button
//         variant="contained"
//         component="label"
//         sx={{ mb: 2, backgroundColor: '#3f51b5', color: '#fff' }}
//         disabled={isUploading} // Disable button while uploading
//       >
//         {isUploading ? 'Uploading...' : 'Choose File'}
//         <input
//           type="file"
//           hidden
//           accept=".xlsx, .xls"
//           onChange={handleFileUpload}
//         />
//       </Button>

//       {fileName && !isUploading && !uploadResponse && !uploadError && (
//         <Typography variant="body1" sx={{ color: '#4caf50' }}>
//           Uploaded file: {fileName}
//         </Typography>
//       )}

//       {uploadResponse && (
//         <Typography variant="body1" sx={{ color: '#4caf50' }}>
//           {uploadResponse.message}
//           {uploadResponse.missingColumns && (
//             <ul>
//               {uploadResponse.missingColumns.map((col, index) => (
//                 <li key={index}>{col}</li>
//               ))}
//             </ul>
//           )}
//         </Typography>
//       )}

//       {uploadError && (
//         <Typography variant="body1" sx={{ color: '#f44336' }}>
//           {uploadError}
//         </Typography>
//       )}

//       <a
//         href="/dummy_error_codes.xlsx"
//         download
//         style={{ textDecoration: 'none' }}
//       >
//         <Typography variant="body2" sx={{ color: '#3f51b5' }}>
//           Download Sample File
//         </Typography>
//       </a>
//     </Box>
//   );
// };

import withComponentAuth from '../../hoc/withComponentAuth';
import React, { useEffect, useState } from 'react';
import { Box, Button, Divider, Tab, Tabs, Typography } from '@mui/material';
import { IBrand } from '../../utils/entities/interface';
import { debounce } from '../../utils/helper';
import { SmartFilter } from '../../components/common/SmartFilter';
import { CreateTableHeader } from '../../components/common/TableHeader';
import Pagination from '../../components/atoms/Pagination';
import { headerBrandTable } from '../../utils/constants';
import {
  GETBrands,
  UploadErrorCodeExcel,
  UploadResponse,
} from '../../services/brands';
import { BrandList } from '../../components/ui/list/Brands';
import AddBrand from '../../components/ui/add/brand';
import { UploadFile } from '@mui/icons-material';
import { Link } from 'react-router-dom';
import useSnackbar from '../../hooks/useSnackbar';
import { tabStyles } from '../Enquiry';
import { AddEditBrandModal } from '../../components/ui/add/brandModal';

const BrandManagement = () => {
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [brands, setBrands] = useState<IBrand[]>([]); // ✅ Default empty array
  const [totalBrands, setTotalBrands] = useState(0);
  const [searchQuery, setSearchQuery] = useState<string | undefined>(undefined);
  const [sort, setSort] = useState<'ASC' | 'DESC'>('ASC');
  const [isLoading, setIsLoading] = useState(true);
  const [openAddModal, setOpenAddModal] = useState<boolean>(false);

  useEffect(() => {
    fetchBrands(page, rowsPerPage, searchQuery, sort);
  }, [page, rowsPerPage, searchQuery, sort]);

  const fetchBrands = async (
    page: number,
    limit: number,
    searchQuery?: string,
    sort?: 'ASC' | 'DESC'
  ) => {
    try {
      setIsLoading(true);
      const response = await GETBrands({
        page,
        limit,
        searchQuery,
        sortOrder: sort,
      });
      // ✅ Ensure response.data is always an array
      setBrands(response?.data || []);
      setTotalBrands(response?.count || 0);
    } catch (error) {
      console.error('Failed to fetch brands:', error);
      // ✅ Set empty array on error
      setBrands([]);
      setTotalBrands(0);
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
    fetchBrands(page, rowsPerPage, searchQuery);
  };

  const handleSaveRefresh = () => {
    refeshList();
  };

  const handleSearchRefresh = debounce((search: string) => {
    setSearchQuery(search);
    setPage(1);
  }, 500);

  const handleFilterRefresh = () => {
    console.log('FILTER HAPPENED');
  };

  const handleSortRefresh = () => {
    setSort(sort == 'ASC' ? 'DESC' : 'ASC');
    refeshList();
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
      <SmartFilter
        title="Errorcode"
        createFilter={['SEARCH', 'ADD', 'UPLOAD']}
        uploadElement={<UploadBox />}
        filterHeader={'Filter Users'}
        addHeader={'Add Brand'}
        addbuttontitle="Add Brand"
        onSaved={handleSaveRefresh}
        onFiltered={handleFilterRefresh}
        onSearch={handleSearchRefresh}
        onSort={handleSortRefresh}
        onUpload={handleSaveRefresh}
        uploadHeader="Upload here"
        onNavigate={handleAddModal}
      />

      <Divider sx={{ marginBottom: 3 }} />
      <AddEditBrandModal
        open={openAddModal}
        onClose={() => setOpenAddModal(false)}
        onSaved={() => {
          handleSaveRefresh();
          setOpenAddModal(false);
        }}
      />

      <Box
        sx={{
          height: '100%',
          maxHeight: '100%',
          overflowY: 'scroll',
          scrollbarWidth: 'none',
        }}
      >
        {/* ✅ Fixed: Add optional chaining or array check */}
        {(!brands || brands.length <= 0) && !isLoading ? (
          <Typography textAlign={'center'} marginTop={'20%'}>
            No Brands Found
          </Typography>
        ) : (
          <BrandList
            brands={brands || []} // ✅ Pass empty array if undefined
            headerCells={headerBrandTable}
            isLoading={isLoading}
            onUpdate={refeshList}
          />
        )}
      </Box>

      <Box display={'block'} bottom={0} right={0}>
        <Pagination
          count={totalBrands}
          page={page - 1}
          rowsPerPage={rowsPerPage}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </Box>
    </Box>
  );
};

export default withComponentAuth(BrandManagement);

const UploadBox = ({ handleDialogClose }: any) => {
  const [uploadResponse, setUploadResponse] = useState<UploadResponse | null>(
    null
  );
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const { SnackbarComponent, showSnackbar } = useSnackbar();

  const handleFileUpload = async (event: any) => {
    const file = event.target.files[0];
    if (!file) return;

    setFileName(file.name);
    setIsUploading(true);

    try {
      const response = await UploadErrorCodeExcel(file);
      setUploadResponse(response);
      setUploadError(null);
      showSnackbar('Uploaded Successfully', 'success');
      setTimeout(() => {
        handleDialogClose();
      }, 1000);
    } catch (error: any) {
      showSnackbar(error.message || 'Something went wrong', 'error');
      setUploadError(error.message);
      setUploadResponse(null);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        border: '2px dashed #3f51b5',
        borderRadius: '8px',
        padding: '20px',
        backgroundColor: '#424242',
        width: '400px',
        margin: '20px auto',
      }}
    >
      {SnackbarComponent}
      <UploadFile sx={{ fontSize: '48px', color: '#3f51b5', mb: 2 }} />
      <Typography variant="h6" sx={{ mb: 1 }}>
        {isUploading ? 'Uploading...' : 'Upload Excel Document'}
      </Typography>

      <Button
        variant="contained"
        component="label"
        sx={{ mb: 2, backgroundColor: '#3f51b5', color: '#fff' }}
        disabled={isUploading}
      >
        {isUploading ? 'Uploading...' : 'Choose File'}
        <input
          type="file"
          hidden
          accept=".xlsx, .xls"
          onChange={handleFileUpload}
        />
      </Button>

      {fileName && !isUploading && !uploadResponse && !uploadError && (
        <Typography variant="body1" sx={{ color: '#4caf50' }}>
          Uploaded file: {fileName}
        </Typography>
      )}

      {uploadResponse && (
        <Typography variant="body1" sx={{ color: '#4caf50' }}>
          {uploadResponse.message}
          {uploadResponse.missingColumns && (
            <ul>
              {uploadResponse.missingColumns.map((col, index) => (
                <li key={index}>{col}</li>
              ))}
            </ul>
          )}
        </Typography>
      )}

      {uploadError && (
        <Typography variant="body1" sx={{ color: '#f44336' }}>
          {uploadError}
        </Typography>
      )}

      <a
        href="/dummy_error_codes.xlsx"
        download
        style={{ textDecoration: 'none' }}
      >
        <Typography variant="body2" sx={{ color: '#3f51b5' }}>
          Download Sample File
        </Typography>
      </a>
    </Box>
  );
};
