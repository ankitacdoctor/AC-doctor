// TableHeaders
export const headerUserTable: [string, number][] = [
  ['Name', 100],
  ['Contact Number', 150],
  ['Type', 100],
  ['Email Address', 140],
  ['Registration Date', 150],
  ['Status', 100],
  ['Action', 50],
];

export const headerErrorCodesTable: [string, number][] = [
  ['Ac Type', 50],
  ['Category', 50],
  ['Modal', 50],
  ['ErrorCode', 50],
  ['Description', 100],
  ['Troubleshooting', 100],
  ['Action', 50],
];
export const headerNotificationTable: [string, number][] = [
  ['Title', 100],
  ['Body', 200],
  ['createdAt', 90],
];

export const headerServicesTable: [string, number][] = [
  ['', 30],
  ['Service', 65],
  // ['Key', 65],s
  ['Category', 70],
  ['Status', 30],
  ['UpdatedAt', 60],
  ['CreatedAt', 60],
  ['Action', 20],
];

export const headerBookingTable: [string, number][] = [
  ['Booking ID', 200],
  ['User Name', 150],
  ['Technician Name', 150],
  ['User Contact', 180],
  ['Booking Slot', 160],
  ['Status', 100],
  ['Action', 120],
];

export const headerLeavesTable: [string, number][] = [
  ['Technician Name', 50],
  ['Leave Type', 50],
  ['Dates', 50],
  ['Reason', 80],
  ['Status', 35],
  ['Action', 20],
];

export const headerPaymentTable: [string, number][] = [
  ['BookingID', 70],
  ['Technician Name', 70],
  ['Technician Phone', 70],
  ['Customer Name', 70],
  ['Customer Phone', 70],
  ['Amount', 40],
  ['Action', 30],
];

export const headerCouponTable: [string, number][] = [
  ['Code', 60],
  ['name', 80],
  ['discount', 50],
  ['expiryDate', 60],
  ['updatedAt', 60],

  ['isActive', 30],
  // [null, 20],
];

export const headerAmcRequestsTable = [
  ['LeadID', 40],
  ['Customer Name', 40],
  ['Customer No.', 40],
  ['Comment', 100],
  ['updatedAt', 50],
  ['createdAt', 50],
];

export const headerFreeConsultancyRequestTable = [
  ['RequestID', 80],
  ['Place', 60],
  ['Brand', 60],
  ['Customer Name', 80],
  ['Customer Phone', 80],
  ['Attachment', 50],
  ['CreatedAt', 100],
];
export const headerTechnicianTable: [string, number][] = [
  // [null, 20],
  ['Name', 70],
  ['Contact Number', 60],
  ['DOB', 80],
  ['Type', 50],
  ['Experience', 50],
  ['Position', 70],
  ['Status', 40],
  // ['Status', 30],
  ['Action', 35],
];

export const headerBrandTable: [string, number][] = [
  ['Brand Name', 50],
  ['UpdatedAt', 40],
  ['CreatedAt', 40],
  ['Number of Errorcode', 30],
  ['Status', 30],
  ['Action', 30],
];
export const headerZonesTable = [
  [null, 10],
  ['Name', 50],
  ['Pincodes', 200],
  ['isActive', 30],
  [null, 20],
];

export const acItems: { name: string }[] = [
  { name: 'Split AC' },
  { name: 'Vrv/vrf AC' },
  { name: 'Window AC' },
  { name: 'Ducted AC' },
  { name: 'Cassette AC' },
  { name: 'Tower AC' },
  { name: 'Concealed AC' },
];
