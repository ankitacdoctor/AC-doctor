// import React, { useState } from 'react';
// import {
//   Box,
//   Button,
//   Collapse,
//   Divider,
//   Drawer,
//   List,
//   ListItem,
//   ListItemIcon,
//   ListItemText,
// } from '@mui/material';
// import {
//   Share,
//   Dashboard,
//   SupportAgent,
//   Build,
//   AdsClick,
//   Logout,
//   Group,
//   FormatListBulleted,
//   Notifications,
//   ExpandLess,
//   ExpandMore,
//   Handshake,
//   ErrorOutline,
//   Collections,
//   Payment,
//   Engineering,
//   HomeRepairService,
//   EventNote,
// } from '@mui/icons-material';

// import { Link, useLocation } from 'react-router-dom';
// import withUserAuth from '../../hoc/withUserAuth';
// import { Images } from '../../assets';

// const Tabs = [
//   { path: '/home', tabName: 'Home', tabIcon: <Dashboard />, isLocked: false },

//   {
//     path: '/enquiries',
//     tabName: 'Enquiries',
//     tabIcon: <FormatListBulleted />,
//     isLocked: false,
//     isNested: true,
//   },
//   {
//     path: '/customers',
//     tabName: 'User',
//     tabIcon: <Group />,
//     isLocked: false,
//     isNested: true,
//   },
//   {
//     path: '/technicians',
//     tabName: 'Technicians',
//     tabIcon: <Engineering />,
//     isNested: true,
//     isLocked: false,
//   },
//   {
//     path: '/payments',
//     tabName: 'Payment',
//     tabIcon: <Payment />,
//     isLocked: false,
//     isNested: false,
//   },

//   {
//     path: '/bookings',
//     tabName: 'Bookings',
//     tabIcon: <FormatListBulleted />,
//     isNested: true,
//     isLocked: false,
//   },
//   {
//     path: '/promotions',
//     tabName: 'Promotion',
//     tabIcon: <Notifications />,
//     isLocked: false,
//   },
// ];

// const Sidebar: React.FC = ({ onLogout }: any) => {
//   const location = useLocation();
//   const [openTab, setOpenTab] = useState<string | null>(null);

//   const handleTabClick = (tabName: string) => {
//     setOpenTab((prevTab) => (prevTab === tabName ? null : tabName));
//   };

//   const isActiveTab = (path: string) => {
//     return location.pathname.startsWith(path);
//   };

//   const activeStyles = {
//     color: 'gray',
//     backgroundColor: 'rgba(0, 0, 0, 0.08)',
//     border: '1px solid #E31E25',
//     borderRadius: 3,
//   };

//   const inactiveStyles = {
//     color: 'gray',
//     backgroundColor: 'transparent',
//     '&:hover': {
//       backgroundColor: 'rgba(0, 0, 0, 0.08)',
//     },
//   };

//   return (
//     <Drawer
//       variant="permanent"
//       sx={{
//         width: 260,
//         flexShrink: 0,
//         padding: 6,
//         zIndex: 5,

//         [`& .MuiDrawer-paper`]: {
//           width: 260,
//           boxSizing: 'border-box',
//           color: '#1B1B1B',
//           backgroundColor: '#181818',
//         },
//       }}
//     >
//       <Box
//         sx={{
//           display: 'flex',
//           flexDirection: 'column',
//           flexGrow: 1,
//           padding: 1,
//         }}
//       >
//         <Box
//           sx={{
//             mt: 1,
//             display: 'flex',
//             justifyContent: 'center',
//           }}
//         >
//           <img
//             src={Images.ACDOCTORLOGO}
//             alt="AC Doctor Logo"
//             style={{ maxWidth: '100px', maxHeight: '100px', margin: 'auto' }}
//           />
//         </Box>
//         <List sx={{ marginTop: 1, flexGrow: 1 }}>
//           {Tabs.map((tab, index) => {
//             const isActive = isActiveTab(tab.path);

//             const handleClick = (e: React.MouseEvent) => {
//               if (tab.isLocked) {
//                 e.preventDefault();
//                 alert(`Access to ${tab.tabName} is restricted.`);
//               }
//             };

//             return (
//               <ListItem
//                 sx={
//                   isActive
//                     ? { ...activeStyles, borderRadius: 3 }
//                     : inactiveStyles
//                 }
//                 key={index}
//                 component={tab.isLocked ? 'div' : Link}
//                 to={!tab.isLocked ? tab.path : undefined}
//                 onClick={handleClick}
//               >
//                 <ListItemIcon sx={{ color: isActive ? '#E31E25' : 'gray' }}>
//                   {tab.tabIcon}
//                 </ListItemIcon>
//                 <ListItemText primary={tab.tabName} />
//               </ListItem>
//             );
//           })}

//           <Divider />
//           <ListItem
//             onClick={() => handleTabClick('Manage')}
//             sx={
//               isActiveTab('/manage')
//                 ? { color: '#E31E25', backgroundColor: 'rgba(0, 0, 0, 0.08)' }
//                 : inactiveStyles
//             }
//           >
//             <ListItemText primary="Manage" />
//             {openTab === 'Manage' ? <ExpandLess /> : <ExpandMore />}
//           </ListItem>
//           <Collapse in={openTab === 'Manage'} timeout="auto" unmountOnExit>
//             <List component="div" disablePadding>
//               <ListItem
//                 component={Link}
//                 to="/manage/leaves "
//                 sx={
//                   isActiveTab('/manage/leaves') ? activeStyles : inactiveStyles
//                 }
//               >
//                 <ListItemIcon
//                   sx={{
//                     color: isActiveTab('/manage/leaves') ? '#E31E25' : 'gray',
//                   }}
//                 >
//                   <EventNote />
//                 </ListItemIcon>
//                 <ListItemText primary="Leaves" />
//               </ListItem>

//               <ListItem
//                 component={Link}
//                 to="/manage/tools"
//                 sx={
//                   isActiveTab('/manage/tools') ? activeStyles : inactiveStyles
//                 }
//               >
//                 <ListItemIcon
//                   sx={{
//                     color: isActiveTab('/manage/tools') ? '#E31E25' : 'gray',
//                   }}
//                 >
//                   <HomeRepairService />
//                 </ListItemIcon>
//                 <ListItemText primary="Tools" />
//               </ListItem>
//               <ListItem
//                 component={Link}
//                 to="/manage/services"
//                 sx={
//                   isActiveTab('/manage/services')
//                     ? activeStyles
//                     : inactiveStyles
//                 }
//               >
//                 <ListItemIcon
//                   sx={{
//                     color: isActiveTab('/manage/services') ? '#E31E25' : 'gray',
//                   }}
//                 >
//                   <Build />
//                 </ListItemIcon>
//                 <ListItemText primary="Services" />
//               </ListItem>
//               <ListItem
//                 component={Link}
//                 to="/manage/coupons"
//                 sx={
//                   isActiveTab('/manage/coupons') ? activeStyles : inactiveStyles
//                 }
//               >
//                 <ListItemIcon
//                   sx={{
//                     color: isActiveTab('/manage/coupons') ? '#E31E25' : 'gray',
//                   }}
//                 >
//                   <AdsClick />
//                 </ListItemIcon>
//                 <ListItemText primary="Coupons" />
//               </ListItem>
//               <ListItem
//                 component={Link}
//                 to="/manage/brand-errors"
//                 sx={
//                   isActiveTab('/manage/brand-errors')
//                     ? activeStyles
//                     : inactiveStyles
//                 }
//               >
//                 <ListItemIcon
//                   sx={{
//                     color: isActiveTab('/manage/brand-errors')
//                       ? '#E31E25'
//                       : 'gray',
//                   }}
//                 >
//                   <ErrorOutline />
//                 </ListItemIcon>
//                 <ListItemText primary="Errorcodes" />
//               </ListItem>
//               <ListItem
//                 component={Link}
//                 to="/manage/banners"
//                 sx={
//                   isActiveTab('/manage/banners') ? activeStyles : inactiveStyles
//                 }
//               >
//                 <ListItemIcon
//                   sx={{
//                     color: isActiveTab('/manage/banners') ? '#E31E25' : 'gray',
//                   }}
//                 >
//                   <Collections />
//                 </ListItemIcon>
//                 <ListItemText primary="Banners" />
//               </ListItem>
//             </List>
//           </Collapse>
//           <Divider />
//           <ListItem
//             onClick={() => handleTabClick('Requests')}
//             sx={
//               isActiveTab('/request')
//                 ? { color: '#E31E25', backgroundColor: 'rgba(0, 0, 0, 0.08)' }
//                 : inactiveStyles
//             }
//           >
//             <ListItemText primary="Requests" />
//             {openTab === 'Requests' ? <ExpandLess /> : <ExpandMore />}
//           </ListItem>
//           <Collapse in={openTab === 'Requests'} timeout="auto" unmountOnExit>
//             <List component="div" disablePadding>
//               <ListItem
//                 component={Link}
//                 to="/request/amc"
//                 sx={isActiveTab('/request/amc') ? activeStyles : inactiveStyles}
//               >
//                 <ListItemIcon
//                   sx={{
//                     color: isActiveTab('/request/amc') ? '#E31E25' : 'gray',
//                   }}
//                 >
//                   <Handshake />
//                 </ListItemIcon>
//                 <ListItemText primary="Amc" />
//               </ListItem>
//               <ListItem
//                 component={Link}
//                 to="/request/free-consultancy"
//                 sx={
//                   isActiveTab('/request/free-consultancy')
//                     ? activeStyles
//                     : inactiveStyles
//                 }
//               >
//                 <ListItemIcon
//                   sx={{
//                     color: isActiveTab('/request/free-consultancy')
//                       ? '#E31E25'
//                       : 'gray',
//                   }}
//                 >
//                   <SupportAgent />
//                 </ListItemIcon>
//                 <ListItemText primary="Free Consultancy" />
//               </ListItem>

//               <ListItem
//                 component={Link}
//                 to="/request/copperpiping"
//                 sx={
//                   isActiveTab('/request/copperpiping')
//                     ? activeStyles
//                     : inactiveStyles
//                 }
//               >
//                 <ListItemIcon
//                   sx={{
//                     color: isActiveTab('/request/copperpiping')
//                       ? '#E31E25'
//                       : 'gray',
//                   }}
//                 >
//                   <Share />
//                 </ListItemIcon>
//                 <ListItemText primary="Copper Piping" />
//               </ListItem>

//               {/* request/copperpiping */}
//             </List>
//           </Collapse>
//         </List>
//         <Box>
//           <ListItem component={Button} onClick={onLogout}>
//             <ListItemIcon>
//               <Logout />
//             </ListItemIcon>
//             <ListItemText secondary="Logout" />
//           </ListItem>
//         </Box>
//       </Box>
//     </Drawer>
//   );
// };

// export default withUserAuth(Sidebar);

// import React, { useEffect, useState } from 'react';
// import {
//   Drawer,
//   Box,
//   List,
//   Divider,
//   ListItemButton,
//   ListItemIcon,
//   ListItemText,
//   Collapse,
//   Button,
//   Tooltip,
//   useTheme,
//   useMediaQuery,
// } from '@mui/material';
// import {
//   Dashboard,
//   Group,
//   Engineering,
//   FormatListBulleted,
//   Payment,
//   Campaign,
//   Build,
//   Handshake,
//   Share,
//   ErrorOutline,
//   Collections,
//   EventNote,
//   HomeRepairService,
//   Calculate,
//   Compare,
//   ExpandLess,
//   ExpandMore,
//   Logout,
//   Notifications,
// } from '@mui/icons-material';
// import { useNavigate, useLocation } from 'react-router-dom';
// import { Images } from '../../assets';
// import withUserAuth from '../../hoc/withUserAuth';

// const DRAWER_WIDTH = 260;
// const COLLAPSED_WIDTH = 70;

// interface MenuItem {
//   title: string;
//   icon: React.ReactNode;
//   path?: string;
//   children?: MenuItem[];
// }

// /* ✅ FINAL MENU STRUCTURE */
// // const menuItems: MenuItem[] = [
// //   { title: 'Dashboard', icon: <Dashboard />, path: '/home' },
// //   { title: 'Enquiries', icon: <FormatListBulleted />, path: '/enquiries' },
// //   { title: 'Users', icon: <Group />, path: '/customers' },
// //   {
// //     title: 'Technicians',
// //     icon: <Engineering />,
// //     children: [
// //       {
// //         title: 'All Technicians',
// //         icon: <Engineering />,
// //         path: '/technicians/all',
// //       },
// //     ],
// //   },
// //   { title: 'Bookings', icon: <FormatListBulleted />, path: '/bookings' },
// //   { title: 'Payments', icon: <Payment />, path: '/payments' },
// //   { title: 'Promotions', icon: <Notifications />, path: '/promotions' },
// //   {
// //     title: 'Leads',
// //     icon: <Campaign />,
// //     children: [
// //       { title: 'A', icon: <Campaign />, path: '/leads/a' },
// //       { title: 'B', icon: <Campaign />, path: '/leads/b' },
// //       { title: 'C', icon: <Campaign />, path: '/leads/c' },
// //     ],
// //   },
// //   {
// //     title: 'Manage',
// //     icon: <Build />,
// //     children: [
// //       { title: 'Services', icon: <Build />, path: '/manage/services' },
// //       { title: 'Coupons', icon: <Campaign />, path: '/manage/coupons' },
// //       { title: 'Banners', icon: <Collections />, path: '/manage/banners' },
// //       { title: 'Tools', icon: <HomeRepairService />, path: '/manage/tools' },
// //       { title: 'Leaves', icon: <EventNote />, path: '/manage/leaves' },
// //     ],
// //   },
// //   {
// //     title: 'Requests',
// //     icon: <Handshake />,
// //     children: [
// //       { title: 'AMC', icon: <Handshake />, path: '/request/amc' },
// //       {
// //         title: 'Copper Piping',
// //         icon: <Share />,
// //         path: '/request/copperpiping',
// //       },
// //       {
// //         title: 'Promotion',
// //         icon: <Notifications />,
// //         path: '/request/promotion',
// //       },
// //       {
// //         title: 'Sell Old AC',
// //         icon: <Engineering />,
// //         path: '/request/sell-old-ac',
// //       },
// //     ],
// //   },
// //   {
// //     title: 'Utility',
// //     icon: <Build />,
// //     children: [
// //       {
// //         title: 'Error Codes',
// //         icon: <ErrorOutline />,
// //         path: '/utility/error-codes',
// //       },
// //       {
// //         title: 'Tonnage Calculator',
// //         icon: <Calculate />,
// //         path: '/utility/tonnage-calculator',
// //       },
// //       { title: 'Comparison', icon: <Compare />, path: '/utility/comparison' },
// //     ],
// //   },
// // ];

// const menuItems: MenuItem[] = [
//   { title: 'Dashboard', icon: <Dashboard />, path: '/home' },
//   { title: 'Enquiries', icon: <FormatListBulleted />, path: '/enquiries' },
//   { title: 'Users', icon: <Group />, path: '/customers' },
//   {
//     title: 'Technicians',
//     icon: <Engineering />,
//     children: [
//       {
//         title: 'All Technicians',
//         icon: <Engineering />,
//         path: '/technicians', // ✅ '/technicians/all' की जगह '/technicians'
//       },
//     ],
//   },
//   { title: 'Bookings', icon: <FormatListBulleted />, path: '/bookings' },
//   { title: 'Payments', icon: <Payment />, path: '/payments' },
//   { title: 'Promotions', icon: <Notifications />, path: '/promotions' },
//   {
//     title: 'Leads',
//     icon: <Campaign />,
//     path: '/leads', // ✅ एक ही रूट, चाइल्ड की जरूरत नहीं
//   },
//   {
//     title: 'Manage',
//     icon: <Build />,
//     children: [
//       { title: 'Services', icon: <Build />, path: '/manage/services' },
//       { title: 'Coupons', icon: <Campaign />, path: '/manage/coupons' },
//       { title: 'Banners', icon: <Collections />, path: '/manage/banners' },
//       { title: 'Tools', icon: <HomeRepairService />, path: '/manage/tools' },
//       { title: 'Leaves', icon: <EventNote />, path: '/manage/leaves' },
//     ],
//   },
//   {
//     title: 'Requests',
//     icon: <Handshake />,
//     children: [
//       { title: 'AMC', icon: <Handshake />, path: '/request/amc' },
//       {
//         title: 'Copper Piping',
//         icon: <Share />,
//         path: '/request/copperpiping',
//       },
//       {
//         title: 'Free Consultancy',
//         icon: <Handshake />,
//         path: '/request/free-consultancy',
//       },
//       {
//         title: 'Sell Old AC',
//         icon: <Engineering />,
//         path: '/request/sell-old-ac',
//       },
//     ],
//   },
//   {
//     title: 'Utility',
//     icon: <Build />,
//     children: [
//       {
//         title: 'Error Codes',
//         icon: <ErrorOutline />,
//         path: '/manage/brand-errors', // ✅ सही रूट
//       },
//       {
//         title: 'Tonnage Calculator',
//         icon: <Calculate />,
//         path: '/utility/tonnage-calculator',
//       },
//       { title: 'Comparison', icon: <Compare />, path: '/utility/comparison' },
//     ],
//   },
// ];

// const Sidebar: React.FC<{ onLogout: () => void }> = ({ onLogout }) => {
//   const theme = useTheme();
//   const location = useLocation();
//   const navigate = useNavigate();
//   const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

//   const [collapsed, setCollapsed] = useState(false);
//   const [openMenu, setOpenMenu] = useState<string | null>(null);

//   /* Auto-open active parent menu */
//   useEffect(() => {
//     const parent = menuItems.find((item) =>
//       item.children?.some((child) =>
//         location.pathname.startsWith(child.path || ''),
//       ),
//     );
//     if (parent) {
//       setOpenMenu(parent.title);
//     }
//   }, [location.pathname]);

//   const drawerWidth = collapsed ? COLLAPSED_WIDTH : DRAWER_WIDTH;

//   return (
//     <Drawer
//       variant={isMobile ? 'temporary' : 'permanent'}
//       open
//       sx={{
//         width: drawerWidth,
//         '& .MuiDrawer-paper': {
//           width: drawerWidth,
//           backgroundColor: '#181818',
//           color: '#fff',
//           overflowX: 'hidden',
//           transition: 'width 0.3s',
//         },
//       }}
//     >
//       {/* LOGO */}
//       <Box
//         onClick={() => setCollapsed(!collapsed)}
//         sx={{
//           height: 70,
//           display: 'flex',
//           alignItems: 'center',
//           justifyContent: 'center',
//           cursor: 'pointer',
//         }}
//       >
//         <img src={Images.ACDOCTORLOGO} alt="AC Doctor" style={{ height: 50 }} />
//       </Box>

//       <Divider />

//       {/* MENU */}
//       <List>
//         {menuItems.map((item) => {
//           const hasChildren = Boolean(item.children);
//           const isActive = item.path && location.pathname.startsWith(item.path);

//           return (
//             <React.Fragment key={item.title}>
//               <Tooltip title={collapsed ? item.title : ''} placement="right">
//                 <ListItemButton
//                   onClick={() =>
//                     hasChildren
//                       ? setOpenMenu(openMenu === item.title ? null : item.title)
//                       : navigate(item.path || '#')
//                   }
//                   sx={{
//                     mx: 1,
//                     borderRadius: 1,
//                     backgroundColor: isActive ? '#2a2a2a' : 'transparent',
//                   }}
//                 >
//                   <ListItemIcon sx={{ color: '#E31E25' }}>
//                     {item.icon}
//                   </ListItemIcon>

//                   {!collapsed && (
//                     <>
//                       <ListItemText primary={item.title} />
//                       {hasChildren &&
//                         (openMenu === item.title ? (
//                           <ExpandLess />
//                         ) : (
//                           <ExpandMore />
//                         ))}
//                     </>
//                   )}
//                 </ListItemButton>
//               </Tooltip>

//               {hasChildren && !collapsed && (
//                 <Collapse in={openMenu === item.title}>
//                   <List>
//                     {item.children?.map((child) => {
//                       const childActive = location.pathname === child.path;

//                       return (
//                         <ListItemButton
//                           key={child.title}
//                           onClick={() => navigate(child.path || '#')}
//                           sx={{
//                             pl: 4,
//                             mx: 1,
//                             borderRadius: 1,
//                             backgroundColor: childActive
//                               ? '#2a2a2a'
//                               : 'transparent',
//                           }}
//                         >
//                           <ListItemIcon sx={{ color: '#E31E25' }}>
//                             {child.icon}
//                           </ListItemIcon>
//                           <ListItemText primary={child.title} />
//                         </ListItemButton>
//                       );
//                     })}
//                   </List>
//                 </Collapse>
//               )}
//             </React.Fragment>
//           );
//         })}
//       </List>

//       <Divider />

//       {/* LOGOUT */}
//       <Box sx={{ mt: 'auto', p: 1 }}>
//         <Button
//           fullWidth
//           startIcon={<Logout />}
//           onClick={onLogout}
//           sx={{
//             color: '#fff',
//             justifyContent: collapsed ? 'center' : 'flex-start',
//           }}
//         >
//           {!collapsed && 'Logout'}
//         </Button>
//       </Box>
//     </Drawer>
//   );
// };

// export default withUserAuth(Sidebar);

// import React, { useEffect, useState } from 'react';
// import {
//   Drawer,
//   Box,
//   List,
//   Divider,
//   ListItemButton,
//   ListItemIcon,
//   ListItemText,
//   Collapse,
//   Button,
//   Tooltip,
//   useTheme,
//   useMediaQuery,
// } from '@mui/material';
// import {
//   Dashboard,
//   Group,
//   Engineering,
//   FormatListBulleted,
//   Payment,
//   Campaign,
//   Build,
//   Handshake,
//   Share,
//   ErrorOutline,
//   Collections,
//   EventNote,
//   HomeRepairService,
//   Calculate,
//   Compare,
//   ExpandLess,
//   ExpandMore,
//   Logout,
//   Notifications,
// } from '@mui/icons-material';
// import { useNavigate, useLocation } from 'react-router-dom';
// import { Images } from '../../assets';
// import withUserAuth from '../../hoc/withUserAuth';

// const DRAWER_WIDTH = 260;
// const COLLAPSED_WIDTH = 70;

// interface MenuItem {
//   title: string;
//   icon: React.ReactNode;
//   path?: string;
//   children?: MenuItem[];
// }

// const menuItems: MenuItem[] = [
//   { title: 'Dashboard', icon: <Dashboard />, path: '/home' },
//   { title: 'Enquiries', icon: <FormatListBulleted />, path: '/enquiries' },
//   { title: 'Users', icon: <Group />, path: '/customers' },
//   {
//     title: 'Technicians',
//     icon: <Engineering />,
//     children: [
//       {
//         title: 'All Technicians',
//         icon: <Engineering />,
//         path: '/technicians',
//       },
//     ],
//   },
//   { title: 'Bookings', icon: <FormatListBulleted />, path: '/bookings' },
//   { title: 'Payments', icon: <Payment />, path: '/payments' },
//   { title: 'Promotions', icon: <Notifications />, path: '/promotions' },

//   {
//     title: 'Leads',
//     icon: <Campaign />,
//     children: [
//       { title: 'A', icon: <Campaign />, path: '/leads/a' },
//       { title: 'B', icon: <Campaign />, path: '/leads/b' },
//       { title: 'C', icon: <Campaign />, path: '/leads/c' },
//     ],
//   },
//   {
//     title: 'Manage',
//     icon: <Build />,
//     children: [
//       { title: 'Services', icon: <Build />, path: '/manage/services' },
//       { title: 'Coupons', icon: <Campaign />, path: '/manage/coupons' },
//       { title: 'Banners', icon: <Collections />, path: '/manage/banners' },
//       { title: 'Tools', icon: <HomeRepairService />, path: '/manage/tools' },
//       { title: 'Leaves', icon: <EventNote />, path: '/manage/leaves' },
//     ],
//   },
//   {
//     title: 'Requests',
//     icon: <Handshake />,
//     children: [
//       { title: 'AMC', icon: <Handshake />, path: '/request/amc' },
//       {
//         title: 'Copper Piping',
//         icon: <Share />,
//         path: '/request/copperpiping',
//       },
//       {
//         title: 'Free Consultancy',
//         icon: <Handshake />,
//         path: '/request/free-consultancy',
//       },
//       {
//         title: 'Sell Old AC',
//         icon: <Engineering />,
//         path: '/request/sell-old-ac',
//       },
//     ],
//   },
//   {
//     title: 'Utility',
//     icon: <Build />,
//     children: [
//       {
//         title: 'Error Codes',
//         icon: <ErrorOutline />,
//         path: '/manage/brand-errors',
//       },
//       {
//         title: 'Tonnage Calculator',
//         icon: <Calculate />,
//         path: '/utility/tonnage-calculator',
//       },
//       { title: 'Comparison', icon: <Compare />, path: '/utility/comparison' },
//     ],
//   },
// ];

// const Sidebar: React.FC<{ onLogout: () => void }> = ({ onLogout }) => {
//   const theme = useTheme();
//   const location = useLocation();
//   const navigate = useNavigate();
//   const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

//   const [collapsed, setCollapsed] = useState(false);
//   const [openMenu, setOpenMenu] = useState<string | null>(null);

//   useEffect(() => {
//     const parent = menuItems.find((item) =>
//       item.children?.some((child) =>
//         location.pathname.startsWith(child.path || '')
//       )
//     );
//     if (parent) {
//       setOpenMenu(parent.title);
//     }
//   }, [location.pathname]);

//   const drawerWidth = collapsed ? COLLAPSED_WIDTH : DRAWER_WIDTH;

//   return (
//     <Drawer
//       variant={isMobile ? 'temporary' : 'permanent'}
//       open
//       sx={{
//         width: drawerWidth,
//         '& .MuiDrawer-paper': {
//           width: drawerWidth,
//           backgroundColor: '#181818',
//           color: '#fff',
//           overflowX: 'hidden',
//           transition: 'width 0.3s',
//         },
//       }}
//     >
//       <Box
//         onClick={() => setCollapsed(!collapsed)}
//         sx={{
//           height: 70,
//           display: 'flex',
//           alignItems: 'center',
//           justifyContent: 'center',
//           cursor: 'pointer',
//         }}
//       >
//         <img src={Images.ACDOCTORLOGO} alt="AC Doctor" style={{ height: 50 }} />
//       </Box>

//       <Divider />

//       <List>
//         {menuItems.map((item) => {
//           const hasChildren = Boolean(item.children);
//           const isActive = item.path && location.pathname.startsWith(item.path);

//           return (
//             <React.Fragment key={item.title}>
//               <Tooltip title={collapsed ? item.title : ''} placement="right">
//                 <ListItemButton
//                   onClick={() =>
//                     hasChildren
//                       ? setOpenMenu(openMenu === item.title ? null : item.title)
//                       : navigate(item.path || '#')
//                   }
//                   sx={{
//                     mx: 1,
//                     borderRadius: 1,
//                     backgroundColor: isActive ? '#2a2a2a' : 'transparent',
//                   }}
//                 >
//                   <ListItemIcon sx={{ color: '#E31E25' }}>
//                     {item.icon}
//                   </ListItemIcon>

//                   {!collapsed && (
//                     <>
//                       <ListItemText primary={item.title} />
//                       {hasChildren &&
//                         (openMenu === item.title ? (
//                           <ExpandLess />
//                         ) : (
//                           <ExpandMore />
//                         ))}
//                     </>
//                   )}
//                 </ListItemButton>
//               </Tooltip>

//               {hasChildren && !collapsed && (
//                 <Collapse in={openMenu === item.title}>
//                   <List>
//                     {item.children?.map((child) => {
//                       const childActive = location.pathname === child.path;

//                       return (
//                         <ListItemButton
//                           key={child.title}
//                           onClick={() => navigate(child.path || '#')}
//                           sx={{
//                             pl: 4,
//                             mx: 1,
//                             borderRadius: 1,
//                             backgroundColor: childActive
//                               ? '#2a2a2a'
//                               : 'transparent',
//                           }}
//                         >
//                           <ListItemIcon sx={{ color: '#E31E25' }}>
//                             {child.icon}
//                           </ListItemIcon>
//                           <ListItemText primary={child.title} />
//                         </ListItemButton>
//                       );
//                     })}
//                   </List>
//                 </Collapse>
//               )}
//             </React.Fragment>
//           );
//         })}
//       </List>

//       <Divider />

//       <Box sx={{ mt: 'auto', p: 1 }}>
//         <Button
//           fullWidth
//           startIcon={<Logout />}
//           onClick={onLogout}
//           sx={{
//             color: '#fff',
//             justifyContent: collapsed ? 'center' : 'flex-start',
//           }}
//         >
//           {!collapsed && 'Logout'}
//         </Button>
//       </Box>
//     </Drawer>
//   );
// };

// export default withUserAuth(Sidebar);

import React, { useEffect, useState } from 'react';
import {
  Drawer,
  Box,
  List,
  Divider,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Collapse,
  Button,
  Tooltip,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import {
  Dashboard,
  Group,
  Engineering,
  FormatListBulleted,
  Payment,
  Campaign,
  Build,
  Handshake,
  Share,
  ErrorOutline,
  Collections,
  EventNote,
  HomeRepairService,
  Calculate,
  Compare,
  ExpandLess,
  ExpandMore,
  Logout,
  Notifications,
  BarChart,
  Category,
  ShoppingBag,
} from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';
import { Images } from '../../assets';
import withUserAuth from '../../hoc/withUserAuth';

const DRAWER_WIDTH = 260;
const COLLAPSED_WIDTH = 70;

interface MenuItem {
  title: string;
  icon: React.ReactNode;
  path?: string;
  children?: MenuItem[];
}

const menuItems: MenuItem[] = [
  { title: 'Dashboard', icon: <Dashboard />, path: '/home' },
  { title: 'Enquiries', icon: <FormatListBulleted />, path: '/enquiries' },
  { title: 'Users', icon: <Group />, path: '/customers' },
  {
    title: 'Technicians',
    icon: <Engineering />,
    children: [
      {
        title: 'All Technicians',
        icon: <Engineering />,
        path: '/technicians',
      },
    ],
  },
  { title: 'Bookings', icon: <FormatListBulleted />, path: '/bookings' },
  { title: 'Payments', icon: <Payment />, path: '/payments' },
  { title: 'Promotions', icon: <Notifications />, path: '/promotions' },
  {
    title: 'Leads',
    icon: <BarChart />,
    children: [
      { title: 'A', icon: <Campaign />, path: '/leads/a' },
      { title: 'B', icon: <Campaign />, path: '/leads/b' },
      { title: 'C', icon: <Campaign />, path: '/leads/c' },
    ],
  },
  {
    title: 'Manage',
    icon: <Build />,
    children: [
      { title: 'Services', icon: <Build />, path: '/manage/services' },
      { title: 'Coupons', icon: <Campaign />, path: '/manage/coupons' },
      { title: 'Banners', icon: <Collections />, path: '/manage/banners' },
      { title: 'Tools', icon: <HomeRepairService />, path: '/manage/tools' },
      { title: 'Leaves', icon: <EventNote />, path: '/manage/leaves' },
      {
        title: 'Brand Errors',
        icon: <ErrorOutline />,
        path: '/manage/brand-errors',
      },
    ],
  },
  {
    title: 'Requests',
    icon: <Handshake />,
    children: [
      { title: 'AMC', icon: <Handshake />, path: '/request/AMC' },
      {
        title: 'Copper Piping',
        icon: <Share />,
        path: '/request/copperpiping',
      },
      {
        title: 'Free Consultancy',
        icon: <Handshake />,
        path: '/request/free-consultancy',
      },
      {
        title: 'Sell Old AC',
        icon: <ShoppingBag />,
        path: '/request/sell-old-ac',
      },
    ],
  },
  {
    title: 'Utility',
    icon: <Category />,
    children: [
      {
        title: 'Error Codes',
        icon: <ErrorOutline />,
        path: '/utility/error-codes',
      },
      {
        title: 'Tonnage Calculator',
        icon: <Calculate />,
        path: '/utility/tonnage-calculator',
      },
      { title: 'Comparison', icon: <Compare />, path: '/utility/comparison' },
    ],
  },
];

const Sidebar: React.FC<{ onLogout: () => void }> = ({ onLogout }) => {
  const theme = useTheme();
  const location = useLocation();
  const navigate = useNavigate();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const [collapsed, setCollapsed] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  useEffect(() => {
    // Find active parent menu based on current location
    const parent = menuItems.find((item) => {
      if (item.path && location.pathname.startsWith(item.path)) return true;
      if (item.children) {
        return item.children.some(
          (child) => child.path && location.pathname.startsWith(child.path)
        );
      }
      return false;
    });
    if (parent) {
      setOpenMenu(parent.title);
    }
  }, [location.pathname]);

  const drawerWidth = collapsed ? COLLAPSED_WIDTH : DRAWER_WIDTH;

  return (
    <Drawer
      variant={isMobile ? 'temporary' : 'permanent'}
      open
      sx={{
        width: drawerWidth,
        '& .MuiDrawer-paper': {
          width: drawerWidth,
          backgroundColor: '#181818',
          color: '#fff',
          overflowX: 'hidden',
          transition: 'width 0.3s',
        },
      }}
    >
      <Box
        onClick={() => setCollapsed(!collapsed)}
        sx={{
          height: 70,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
        }}
      >
        <img src={Images.ACDOCTORLOGO} alt="AC Doctor" style={{ height: 50 }} />
      </Box>

      <Divider />

      <List>
        {menuItems.map((item) => {
          const hasChildren = Boolean(item.children);
          const isActive = item.path && location.pathname.startsWith(item.path);

          return (
            <React.Fragment key={item.title}>
              <Tooltip title={collapsed ? item.title : ''} placement="right">
                <ListItemButton
                  onClick={() =>
                    hasChildren
                      ? setOpenMenu(openMenu === item.title ? null : item.title)
                      : navigate(item.path || '#')
                  }
                  sx={{
                    mx: 1,
                    borderRadius: 1,
                    backgroundColor: isActive ? '#2a2a2a' : 'transparent',
                    '&:hover': {
                      backgroundColor: '#2a2a2a',
                    },
                  }}
                >
                  <ListItemIcon sx={{ color: '#E31E25' }}>
                    {item.icon}
                  </ListItemIcon>

                  {!collapsed && (
                    <>
                      <ListItemText primary={item.title} />
                      {hasChildren &&
                        (openMenu === item.title ? (
                          <ExpandLess />
                        ) : (
                          <ExpandMore />
                        ))}
                    </>
                  )}
                </ListItemButton>
              </Tooltip>

              {hasChildren && !collapsed && (
                <Collapse
                  in={openMenu === item.title}
                  timeout="auto"
                  unmountOnExit
                >
                  <List>
                    {item.children?.map((child) => {
                      const childActive = location.pathname === child.path;

                      return (
                        <ListItemButton
                          key={child.title}
                          onClick={() => navigate(child.path || '#')}
                          sx={{
                            pl: 4,
                            mx: 1,
                            borderRadius: 1,
                            backgroundColor: childActive
                              ? '#2a2a2a'
                              : 'transparent',
                            '&:hover': {
                              backgroundColor: '#2a2a2a',
                            },
                          }}
                        >
                          <ListItemIcon sx={{ color: '#E31E25' }}>
                            {child.icon}
                          </ListItemIcon>
                          <ListItemText primary={child.title} />
                        </ListItemButton>
                      );
                    })}
                  </List>
                </Collapse>
              )}
            </React.Fragment>
          );
        })}
      </List>

      <Divider />

      <Box sx={{ mt: 'auto', p: 1 }}>
        <Button
          fullWidth
          startIcon={<Logout />}
          onClick={onLogout}
          sx={{
            color: '#fff',
            justifyContent: collapsed ? 'center' : 'flex-start',
            '&:hover': {
              backgroundColor: '#2a2a2a',
            },
          }}
        >
          {!collapsed && 'Logout'}
        </Button>
      </Box>
    </Drawer>
  );
};

export default withUserAuth(Sidebar);
