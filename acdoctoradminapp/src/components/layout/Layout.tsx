// import React, { useEffect, useRef } from 'react';
// import { Box, Toolbar } from '@mui/material';
// import Header from './Header';
// import Sidebar from './Sidebar';
// import { Outlet } from 'react-router-dom';
// import { useAuth } from '../../store/AuthContext';

// const Layout: React.FC = () => {
//   const headerRef = useRef<HTMLDivElement | null>(null);
//   const sidebarRef = useRef<HTMLDivElement | null>(null);
//   const { dimensions, setDimensions } = useAuth();

//   useEffect(() => {
//     const headerObserver = new ResizeObserver(() => {
//       if (headerRef.current) {
//         const newHeaderDimensions = {
//           width: headerRef.current.offsetWidth,
//           height: headerRef.current.offsetHeight,
//         };
//         setDimensions((prev) => ({
//           ...prev,
//           header: newHeaderDimensions,
//         }));
//       }
//     });

//     const sidebarObserver = new ResizeObserver(() => {
//       if (sidebarRef.current) {
//         const newSidebarDimensions = {
//           width: sidebarRef.current.offsetWidth,
//           height: sidebarRef.current.offsetHeight,
//         };
//         setDimensions((prev) => ({
//           ...prev,
//           sidebar: newSidebarDimensions,
//         }));
//       }
//     });

//     if (headerRef.current) {
//       headerObserver.observe(headerRef.current);
//     }
//     if (sidebarRef.current) {
//       sidebarObserver.observe(sidebarRef.current);
//     }

//     // Cleanup function
//     return () => {
//       if (headerRef.current) {
//         headerObserver.unobserve(headerRef.current);
//       }
//       if (sidebarRef.current) {
//         sidebarObserver.unobserve(sidebarRef.current);
//       }
//     };
//   }, [setDimensions]);

//   return (
//     <Box sx={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
//       {/* <Header ref={headerRef} /> */}
//       <Box sx={{ display: 'flex', flexGrow: 1, overflow: 'hidden' }}>
//         <div ref={sidebarRef} style={{ zIndex: 1 }}>
//           <Sidebar />
//         </div>
//         <Box
//           component="main"
//           sx={{
//             flexGrow: 1,
//             overflowY: 'auto',
//             maxHeight: '100vh',
//             height: '100vh',
//             // marginTop: dimensions.header.height + 'px',
//             marginBottom: '2px',
//             // border: '1px solid pink',
//             scrollbarWidth: 'none',
//             // overflow: 'hidden',
//           }}
//         >
//           <Outlet />
//         </Box>
//       </Box>
//     </Box>
//   );
// };

// export default Layout;

import React, { useEffect, useRef } from 'react';
import { Box } from '@mui/material';
import Sidebar from './Sidebar';
import { Outlet } from 'react-router-dom';
import { useAuth } from '../../store/AuthContext';

const Layout: React.FC = () => {
  const headerRef = useRef<HTMLDivElement | null>(null);
  const sidebarRef = useRef<HTMLDivElement | null>(null);
  const { dimensions, setDimensions } = useAuth();

  // Add logout handler
  const handleLogout = () => {
    // Your logout logic here
    console.log('Logout clicked');
    // Example: clear tokens, redirect to login, etc.
    // You might want to call a logout function from your auth context
  };

  useEffect(() => {
    const headerObserver = new ResizeObserver(() => {
      if (headerRef.current) {
        const newHeaderDimensions = {
          width: headerRef.current.offsetWidth,
          height: headerRef.current.offsetHeight,
        };
        setDimensions((prev) => ({
          ...prev,
          header: newHeaderDimensions,
        }));
      }
    });

    const sidebarObserver = new ResizeObserver(() => {
      if (sidebarRef.current) {
        const newSidebarDimensions = {
          width: sidebarRef.current.offsetWidth,
          height: sidebarRef.current.offsetHeight,
        };
        setDimensions((prev) => ({
          ...prev,
          sidebar: newSidebarDimensions,
        }));
      }
    });

    if (headerRef.current) {
      headerObserver.observe(headerRef.current);
    }
    if (sidebarRef.current) {
      sidebarObserver.observe(sidebarRef.current);
    }

    // Cleanup function with proper variable references
    return () => {
      const headerCurrent = headerRef.current;
      const sidebarCurrent = sidebarRef.current;

      if (headerCurrent) {
        headerObserver.unobserve(headerCurrent);
      }
      if (sidebarCurrent) {
        sidebarObserver.unobserve(sidebarCurrent);
      }
    };
  }, [setDimensions]);

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
      <Box sx={{ display: 'flex', flexGrow: 1, overflow: 'hidden' }}>
        <div ref={sidebarRef} style={{ zIndex: 1 }}>
          {/* Add onLogout prop here */}
          <Sidebar onLogout={handleLogout} />
        </div>
        <Box
          component="main"
          sx={{
            flexGrow: 1,
            overflowY: 'auto',
            maxHeight: '100vh',
            height: '100vh',
            marginBottom: '2px',
            scrollbarWidth: 'none',
          }}
        >
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
};

export default Layout;
