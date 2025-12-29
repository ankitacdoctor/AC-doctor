// import React from 'react';
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import Layout from '../components/layout/Layout';
// import Dashboard from '../pages/Dashboard';
// import ServiceManagement from '../pages/Services/Services';
// import Login from '../pages/Login';
// import PrivateRoute from './PrivateRoute';
// import ZonesManagement from '../pages/Zones';
// import TechnicianManagement from '../pages/Technicians/Technicians';
// import Booking from '../pages/Booking/Booking';
// import AdsManagement from '../pages/Ads/Ads';
// import ManageService from '../pages/Services/ManageService';
// import UserManagement from '../pages/Users/Users';
// import ManageUser from '../pages/Users/ManageUsers';
// import TechnicianDetail from '../pages/Technicians/Details';
// import Amc from '../pages/Amc';
// import Notifications from '../pages/Notifications';
// import BrandManagement from '../pages/Brands';
// import FreeConsultancy from '../pages/FreeConsultancy';
// import ManageBrand from '../pages/Brands/details';
// import Enquiry from '../pages/Enquiry';
// import Payment from '../pages/Payments';
// import CopperPiping from '../pages/Copperpiping';
// import BannerManagement from '../pages/Banners';
// import LeavesManagement from '../pages/Leaves';
// import { PaymentDetails } from '../pages/Payments/Details';
// import { ViewBooking } from '../pages/Booking/actions/Viewbooking';
// import AddBooking from '../pages/Booking/actions/Addbooking';
// import { AssignBooking } from '../pages/Booking/actions/Assignbooking';
// import { UserHistory } from '../pages/Users/History';
// import { TechcieHistoryComp } from '../pages/Technicians/History';
// import ToolManagement from '../pages/Tools';

// const AppRoutes: React.FC = () => {
//   return (
//     <Router>
//       <Routes>
//         <Route path="/" element={<Login />} />
//         <Route element={<PrivateRoute />}>
//           <Route element={<Layout />}>
//             <Route path="home" element={<Dashboard />} />
//             <Route path="enquiries" element={<Enquiry />} />
//             <Route path="payments" element={<Payment />} />
//             <Route path="payments/:paymentId" element={<PaymentDetails />} />
//             <Route path="customers" element={<UserManagement />} />
//             <Route path="customers/:userId" element={<ManageUser />} />
//             <Route
//               path="customers/history/:bookingId"
//               element={<UserHistory />}
//             />
//             <Route path="zones" element={<ZonesManagement />} />
//             <Route path="technicians" element={<TechnicianManagement />} />
//             <Route
//               path="technicians/:technicianId"
//               element={<TechnicianDetail />}
//             />
//             <Route
//               path="technician/history/:bookingId"
//               element={<TechcieHistoryComp />}
//             />

//             <Route path="promotions" element={<Notifications />} />
//             <Route path="manage/tools" element={<ToolManagement />} />
//             <Route path="manage/services" element={<ServiceManagement />} />
//             <Route path="manage/services/create" element={<ManageService />} />
//             <Route
//               path="manage/services/:serviceId"
//               element={<ManageService />}
//             />
//             <Route path="bookings" element={<Booking />} />
//             <Route path="bookings/create" element={<AddBooking />} />
//             <Route
//               path="bookings/:bookingId"
//               element={<ViewBooking type="VIEWDETAIL" />}
//             />
//             <Route
//               path="bookings/assign/:bookingId"
//               element={<AssignBooking />}
//             />

//             <Route path="bookings/edit/:bookingId" element={<AddBooking />} />
//             <Route path="manage/leaves" element={<LeavesManagement />} />
//             <Route path="manage/coupons" element={<AdsManagement />} />
//             <Route path="manage/brand-errors" element={<BrandManagement />} />
//             <Route path="manage/banners" element={<BannerManagement />} />
//             <Route
//               path="manage/brand-errors/:brandId"
//               element={<ManageBrand />}
//             />
//             <Route path="request/amc" element={<Amc />} />
//             <Route
//               path="request/free-consultancy"
//               element={<FreeConsultancy />}
//             />
//             <Route path="request/copperpiping" element={<CopperPiping />} />
//           </Route>
//         </Route>
//       </Routes>
//     </Router>
//   );
// };

// export default AppRoutes;

// import React from 'react';
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import Layout from '../components/layout/Layout';
// import Dashboard from '../pages/Dashboard';
// import ServiceManagement from '../pages/Services/Services';
// import Login from '../pages/Login';
// import PrivateRoute from './PrivateRoute';
// import ZonesManagement from '../pages/Zones';
// import TechnicianManagement from '../pages/Technicians/Technicians';
// import Booking from '../pages/Booking/Booking';
// import AdsManagement from '../pages/Ads/Ads';
// import ManageService from '../pages/Services/ManageService';
// import UserManagement from '../pages/Users/Users';
// import ManageUser from '../pages/Users/ManageUsers';
// import TechnicianDetail from '../pages/Technicians/Details';
// import Amc from '../pages/Amc';
// import Notifications from '../pages/Notifications';
// import BrandManagement from '../pages/Brands';
// import FreeConsultancy from '../pages/FreeConsultancy';
// import ManageBrand from '../pages/Brands/details';
// import Enquiry from '../pages/Enquiry';
// import Payment from '../pages/Payments';
// import CopperPiping from '../pages/Copperpiping';
// import BannerManagement from '../pages/Banners';
// import LeavesManagement from '../pages/Leaves';
// import { PaymentDetails } from '../pages/Payments/Details';
// import { ViewBooking } from '../pages/Booking/actions/Viewbooking';
// import AddBooking from '../pages/Booking/actions/Addbooking';
// import { AssignBooking } from '../pages/Booking/actions/Assignbooking';
// import { UserHistory } from '../pages/Users/History';
// import { TechcieHistoryComp } from '../pages/Technicians/History';
// import ToolManagement from '../pages/Tools';
// // नए पेज इम्पोर्ट करें
// import LeadsManagement from '../pages/Leads';
// import TonnageCalculator from '../pages/TonnageCalculator';
// import Comparison from '../pages/Comparison';
// import SellOldAC from '../pages/SellOldAC';

// const AppRoutes: React.FC = () => {
//   return (
//     <Router>
//       <Routes>
//         <Route path="/" element={<Login />} />
//         <Route element={<PrivateRoute />}>
//           <Route element={<Layout />}>
//             <Route path="home" element={<Dashboard />} />
//             <Route path="enquiries" element={<Enquiry />} />
//             <Route path="payments" element={<Payment />} />
//             <Route path="payments/:paymentId" element={<PaymentDetails />} />
//             <Route path="customers" element={<UserManagement />} />
//             <Route path="customers/:userId" element={<ManageUser />} />
//             <Route
//               path="customers/history/:bookingId"
//               element={<UserHistory />}
//             />
//             <Route path="zones" element={<ZonesManagement />} />
//             <Route path="technicians" element={<TechnicianManagement />} />
//             <Route
//               path="technicians/:technicianId"
//               element={<TechnicianDetail />}
//             />
//             <Route
//               path="technician/history/:bookingId"
//               element={<TechcieHistoryComp />}
//             />
//             <Route path="promotions" element={<Notifications />} />
//             <Route path="manage/tools" element={<ToolManagement />} />
//             <Route path="manage/services" element={<ServiceManagement />} />
//             <Route path="manage/services/create" element={<ManageService />} />
//             <Route
//               path="manage/services/:serviceId"
//               element={<ManageService />}
//             />
//             <Route path="bookings" element={<Booking />} />
//             <Route path="bookings/create" element={<AddBooking />} />
//             <Route
//               path="bookings/:bookingId"
//               element={<ViewBooking type="VIEWDETAIL" />}
//             />
//             <Route
//               path="bookings/assign/:bookingId"
//               element={<AssignBooking />}
//             />
//             <Route path="bookings/edit/:bookingId" element={<AddBooking />} />
//             <Route path="manage/leaves" element={<LeavesManagement />} />
//             <Route path="manage/coupons" element={<AdsManagement />} />
//             <Route path="manage/brand-errors" element={<BrandManagement />} />
//             <Route path="manage/banners" element={<BannerManagement />} />
//             <Route
//               path="manage/brand-errors/:brandId"
//               element={<ManageBrand />}
//             />
//             <Route path="request/amc" element={<Amc />} />
//             <Route
//               path="request/free-consultancy"
//               element={<FreeConsultancy />}
//             />
//             <Route path="request/copperpiping" element={<CopperPiping />} />
//             {/* नए रूट्स जोड़ें */}
//             <Route path="leads" element={<LeadsManagement />} />
//             <Route path="utility/error-codes" element={<BrandManagement />} />
//             <Route
//               path="utility/tonnage-calculator"
//               element={<TonnageCalculator />}
//             />
//             <Route path="utility/comparison" element={<Comparison />} />
//             <Route path="request/sell-old-ac" element={<SellOldAC />} />
//           </Route>
//         </Route>
//       </Routes>
//     </Router>
//   );
// };

// export default AppRoutes;

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import Dashboard from '../pages/Dashboard';
import ServiceManagement from '../pages/Services/Services';
import Login from '../pages/Login';
import PrivateRoute from './PrivateRoute';
import ZonesManagement from '../pages/Zones';
import TechnicianManagement from '../pages/Technicians/Technicians';
import Booking from '../pages/Booking/Booking';
import AdsManagement from '../pages/Ads/Ads';
import ManageService from '../pages/Services/ManageService';
import UserManagement from '../pages/Users/Users';
import ManageUser from '../pages/Users/ManageUsers';
import TechnicianDetail from '../pages/Technicians/Details';
import Amc from '../pages/Amc';
import Notifications from '../pages/Notifications';
import BrandManagement from '../pages/Brands';
import FreeConsultancy from '../pages/FreeConsultancy';
import ManageBrand from '../pages/Brands/details';
import Enquiry from '../pages/Enquiry';
import Payment from '../pages/Payments';
import CopperPiping from '../pages/Copperpiping';
import BannerManagement from '../pages/Banners';
import LeavesManagement from '../pages/Leaves';
import { PaymentDetails } from '../pages/Payments/Details';
import { ViewBooking } from '../pages/Booking/actions/Viewbooking';
import AddBooking from '../pages/Booking/actions/Addbooking';
import { AssignBooking } from '../pages/Booking/actions/Assignbooking';
import { UserHistory } from '../pages/Users/History';
import { TechcieHistoryComp } from '../pages/Technicians/History';
import ToolManagement from '../pages/Tools';
import LeadsManagement from '../pages/Leads';
import TonnageCalculator from '../pages/TonnageCalculator';
import Comparison from '../pages/Comparison';
import SellOldAC from '../pages/SellOldAC';

const AppRoutes: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route element={<PrivateRoute />}>
          <Route element={<Layout />}>
            <Route path="home" element={<Dashboard />} />
            <Route path="enquiries" element={<Enquiry />} />
            <Route path="payments" element={<Payment />} />
            <Route path="payments/:paymentId" element={<PaymentDetails />} />
            <Route path="customers" element={<UserManagement />} />
            <Route path="customers/:userId" element={<ManageUser />} />
            <Route
              path="customers/history/:bookingId"
              element={<UserHistory />}
            />
            <Route path="zones" element={<ZonesManagement />} />
            <Route path="technicians" element={<TechnicianManagement />} />
            <Route
              path="technicians/:technicianId"
              element={<TechnicianDetail />}
            />
            <Route
              path="technician/history/:bookingId"
              element={<TechcieHistoryComp />}
            />
            <Route path="promotions" element={<Notifications />} />
            <Route path="manage/tools" element={<ToolManagement />} />
            <Route path="manage/services" element={<ServiceManagement />} />
            <Route path="manage/services/create" element={<ManageService />} />
            <Route
              path="manage/services/:serviceId"
              element={<ManageService />}
            />
            <Route path="bookings" element={<Booking />} />
            <Route path="bookings/create" element={<AddBooking />} />
            <Route
              path="bookings/:bookingId"
              element={<ViewBooking type="VIEWDETAIL" />}
            />
            <Route
              path="bookings/assign/:bookingId"
              element={<AssignBooking />}
            />
            <Route path="bookings/edit/:bookingId" element={<AddBooking />} />
            <Route path="manage/leaves" element={<LeavesManagement />} />
            <Route path="manage/coupons" element={<AdsManagement />} />
            <Route path="manage/brand-errors" element={<BrandManagement />} />
            <Route path="manage/banners" element={<BannerManagement />} />
            <Route
              path="manage/brand-errors/:brandId"
              element={<ManageBrand />}
            />
            <Route path="request/amc" element={<Amc />} />
            <Route
              path="request/free-consultancy"
              element={<FreeConsultancy />}
            />
            <Route path="request/copperpiping" element={<CopperPiping />} />
            <Route path="leads" element={<LeadsManagement />} />
            <Route path="utility/error-codes" element={<BrandManagement />} />
            <Route
              path="utility/tonnage-calculator"
              element={<TonnageCalculator />}
            />
            <Route path="utility/comparison" element={<Comparison />} />
            <Route path="request/sell-old-ac" element={<SellOldAC />} />
          </Route>
        </Route>
      </Routes>
    </Router>
  );
};

export default AppRoutes;
