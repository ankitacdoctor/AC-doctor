import {
  TechnicianKycStatus,
  TechnicianPosition,
  TechnicianStatus,
  TechnicianType,
} from '../utils/entities/type';
import { ITechnician, ProfessionalSkill } from '../utils/entities/interface';
import { get, post, put } from './https';

interface Pagination {
  totalUsers: number;
  page: number;
  limit: number;
  totalPages: number;
}

interface TechnicianListResponse {
  status: boolean;
  data: ITechnician[];
  count: number;
  pagination: Pagination;
}

const GETTechnicians = async ({
  page = 1,
  limit = 10,
  searchQuery = '',
  sortField = 'name',
  sortOrder = 'ASC',
  type,
  position,
  status,
  kycStatus,
}: {
  page?: number;
  limit?: number;
  searchQuery?: string;
  sortField?: string;
  sortOrder?: 'ASC' | 'DESC';
  type?: TechnicianType | any;
  position?: TechnicianPosition | any;
  status?: TechnicianStatus | any;
  kycStatus?: TechnicianKycStatus | any;
}): Promise<TechnicianListResponse> => {
  // Initialize the base URL
  let url = `/api/v1/admin/technician/list?limit=${limit}&page=${page}`;

  console.log('TYPE', type);
  // Conditionally add search parameter if provided
  if (searchQuery) {
    url += `&search=${searchQuery}`;
  }

  // Conditionally add sortField and sortOrder if they are provided
  if (sortField && sortField !== 'name') {
    // assuming 'name' is the default field, you can change it if needed
    url += `&sortField=${sortField}`;
  }

  if (sortOrder && sortOrder !== 'ASC') {
    // assuming 'ASC' is the default sort order
    url += `&sortOrder=${sortOrder}`;
  }

  if (type) {
    url += `&type=${type}`;
  }
  if (position) {
    url += `&position=${position}`;
  }
  if (status) {
    url += `&status=${status}`;
  }
  if (kycStatus) {
    url += `&kycStatus=${kycStatus}`;
  } // Fetch the response
  const response = await post(url); // Use the previously defined `get` function

  if (response.status == 200) {
    return response.data; // If status is true, return the user data
  } else {
    throw new Error('Failed to fetch users');
  }
};
const GETAvailableTechnicians = async ({
  page = 1,
  limit = 10,
  searchQuery = '',
  sortField = 'name',
  sortOrder = 'ASC',
  type,
  position,
  status,
  kycStatus,
}: {
  page?: number;
  limit?: number;
  searchQuery?: string;
  sortField?: string;
  sortOrder?: 'ASC' | 'DESC';
  type?: TechnicianType | any;
  position?: TechnicianPosition | any;
  status?: TechnicianStatus | any;
  kycStatus?: TechnicianKycStatus | any;
}): Promise<TechnicianListResponse> => {
  // Initialize the base URL
  let url = `/api/v1/admin/technician/list/available?limit=${limit}&page=${page}`;

  console.log('TYPE', type);
  // Conditionally add search parameter if provided
  if (searchQuery) {
    url += `&search=${searchQuery}`;
  }

  // Conditionally add sortField and sortOrder if they are provided
  if (sortField && sortField !== 'name') {
    // assuming 'name' is the default field, you can change it if needed
    url += `&sortField=${sortField}`;
  }

  if (sortOrder && sortOrder !== 'ASC') {
    // assuming 'ASC' is the default sort order
    url += `&sortOrder=${sortOrder}`;
  }

  if (type) {
    url += `&type=${type}`;
  }
  if (position) {
    url += `&position=${position}`;
  }
  if (status) {
    url += `&status=${status}`;
  }
  if (kycStatus) {
    url += `&kycStatus=${kycStatus}`;
  } // Fetch the response
  const response = await get(url); // Use the previously defined `get` function

  if (response.status == 200) {
    return response.data; // If status is true, return the user data
  } else {
    throw new Error('Failed to fetch users');
  }
};
const ToggleTechnicianStatus = async (
  technicianId: string
): Promise<number> => {
  // Call the API endpoint to toggle user active/inactive status
  const response = await post(
    `/api/v1/admin/technician/status?technicianId=${technicianId}`
  );

  if (response.status == 200) {
    return 200; // Return success message (User activated/deactivated)
  } else {
    throw new Error(
      response.statusText || 'Failed to change technician status'
    );
  }
};
const UpdateKycStatus = async (
  technicianId: string,
  kycStatus: 'APPROVE' | 'REJECT' | 'REQUEST'
): Promise<number> => {
  const url = `/api/v1/admin/technician/kycstatus`;
  const result = await post(url, { technicianId, action: kycStatus });
  if (result.status == 200) {
    return 200;
  } else {
    throw Error('Failed To Update KYC Status');
  }
};
const CreateTechnician = async ({
  phoneNumber,
  name,
  email,
  profilePhoto,
  joiningDate,
  type,
  position,
  secondaryContactNumber,
  dob,
  experience,
  professionalSkills,
}: {
  phoneNumber: string;
  name: string;
  email: string;
  profilePhoto: string | null;
  joiningDate: Date;
  dob: Date;
  type: 'ACD' | 'FC';
  position: TechnicianPosition;
  secondaryContactNumber: string;
  experience: string;
  professionalSkills: ProfessionalSkill[];
}): Promise<number> => {
  const payload: Record<string, any> = {
    name,
    type,
    countryCode: '91',
    phoneNumber,
    position,
  };

  if (secondaryContactNumber) {
    payload.secondaryContactNumber = secondaryContactNumber;
  }

  if (email) {
    payload.email = email;
  }

  if (profilePhoto) {
    payload.profilePhoto = profilePhoto;
  }

  if (experience) {
    payload.experience = experience;
  }
  if (joiningDate && !isNaN(new Date(joiningDate).getTime())) {
    payload.joiningDate = joiningDate;
  }

  if (dob && !isNaN(new Date(dob).getTime())) {
    payload.dob = dob;
  }

  if (Array.isArray(professionalSkills)) {
    payload.professionalSkills = professionalSkills;
  }
  const response = await post('/api/v1/admin/technician/create', payload);

  if (response.status == 201) {
    return 201;
  } else {
    throw new Error(response.statusText || 'Failed to create technician');
  }
};
const EditTechnician = async ({
  name,
  joiningDate,
  email,
  profilePhoto,
  technicianId,
  position,
  type,
  secondaryContactNumber,
  phoneNumber,
  dob,
  experience,
}: {
  name: string;
  joiningDate: Date;
  email?: string;
  profilePhoto: string | null;
  technicianId: string;
  position: TechnicianPosition;
  type: TechnicianType;
  phoneNumber: string;
  secondaryContactNumber: string;
  dob: Date;
  experience: string;
}): Promise<number> => {
  // Construct payload dynamically
  const payload: Record<string, any> = {
    name,
    technicianId,
    position,
    type,
    countryCode: '91',
    phoneNumber,
    experience,
  };

  if (secondaryContactNumber) {
    payload.secondaryContactNumber = secondaryContactNumber;
  }

  if (email) {
    payload.email = email;
  }

  if (profilePhoto) {
    payload.profilePhoto = profilePhoto;
  }
  if (joiningDate && !isNaN(new Date(joiningDate).getTime())) {
    payload.joiningDate = joiningDate;
  }

  if (dob && !isNaN(new Date(dob).getTime())) {
    payload.dob = dob;
  }
  // Make the API request
  const response = await post('/api/v1/admin/technician/edit', payload);

  // Handle the response
  if (response.status === 200) {
    return 200; // Return success message
  } else {
    throw new Error(response.statusText || 'Failed to Edit technician');
  }
};
const GetTechnician = async (technicianId: string): Promise<ITechnician> => {
  const url = `/api/v1/admin/technician/${technicianId}`;
  const result = await get(url);
  if (result.status == 200) {
    return result.data.data;
  } else {
    throw Error('Failed to getting technician details');
  }
};
const AddDocument = async ({
  technicianId,
  comment,
  type,
  docUrl,
}: {
  technicianId: string;
  comment: string;
  type: string;
  docUrl: string;
}): Promise<number> => {
  const url = `/api/v1/admin/technician/kyc/manage/${technicianId}`;
  const result = await post(url, { comment, type, docUrl });
  if (result.status == 200) {
    return 200;
  } else {
    throw new Error(result.statusText || 'Failed to Add Documents');
  }
};
const TechnicianHistory = async (
  technicianId: string,
  startDate?: Date,
  endDate?: Date
) => {
  let url = `/api/v1/admin/technician/self-booking/list/${technicianId}`;
  if (startDate && endDate) {
    url += `?startDate=${startDate.toISOString()}&endDate=${endDate.toISOString()}`;
  }
  const result = await get(url);
  if (result.status == 200 && Array.isArray(result.data.data)) {
    return result.data.data;
  } else {
    throw new Error(result.statusText || 'Failed to Get History');
  }
};
const CompleteProfile = async ({
  name,
  email,
  secondaryContactNumber,
  dob,
  technicianId,
}: {
  name: string;
  email: string;
  dob: Date;
  technicianId: string;
  secondaryContactNumber: string;
}): Promise<number> => {
  // Construct payload dynamically
  const payload: Record<string, any> = {
    name,
  };

  if (secondaryContactNumber) {
    payload.secondaryContactNumber = secondaryContactNumber;
  }

  if (email) {
    payload.email = email;
  }

  if (dob && !isNaN(new Date(dob).getTime())) {
    payload.dob = dob;
  }

  const response = await post(
    `/api/v1/admin/technician/profile/${technicianId}`,
    payload
  );
  if (response.status == 200) {
    return 200; // Return success message (User activated/deactivated)
  } else {
    throw new Error(response.statusText || 'Failed to create technician');
  }
};

interface UpdateProfessionalDetailsPayload {
  technicianId: string;
  professionalSkills: ProfessionalSkill[];
  position: string;
  exp: string;
}

const UpdateProfessionalDetails = async ({
  technicianId,
  professionalSkills,
  position,
  exp,
}: UpdateProfessionalDetailsPayload): Promise<number> => {
  const result = await put(
    `/api/v1/admin/technician/professional-skill/${technicianId}`,
    {
      professionalSkills,
      position,
      exp,
    }
  );

  if (result.status) {
    return 200;
  } else {
    throw new Error(result.statusText);
  }
};

export interface IAttendance {
  _id: string;
  technicianId: string;
  date: string; // ISO string format
  type: 'PRESENT' | 'ABSENT' | 'LEAVE' | 'HOLIDAY';
  description: string;
  createdAt: string;
  updatedAt: string;
}

const GetAttendance = async ({
  technicianId,
  startDate,
  endDate,
}: {
  technicianId: string;
  startDate: Date;
  endDate: Date;
}): Promise<IAttendance[]> => {
  const url = `/api/v1/admin/attendance/list?technicianId=${technicianId}&startDate=${startDate.toISOString()}&endDate=${endDate.toISOString()}`;
  const result = await get(url);

  if (result.status === 200 && Array.isArray(result.data.data)) {
    return result.data.data as IAttendance[];
  } else {
    throw new Error(result.statusText || 'Failed to fetch attendance data');
  }
};

const MarkAttendance = async ({
  technicianId,
  date,
  type,
  description,
}: {
  technicianId: string;
  date: Date;
  type: 'PRESENT' | 'ABSENT' | 'LEAVE' | 'HOLIDAY';
  description: string;
}) => {
  const EPURL = `/api/v1/admin/attendance/mark/${technicianId}`;

  const result = await post(EPURL, {
    date: date.toISOString(),
    type,
    description,
  });

  console.log('MARK ATTENDANCE RESULT', result);
  if (result.status === 200) {
    return 200;
  } else {
    throw new Error(result.statusText || 'Failed to mark attendance');
  }
};

export {
  GETTechnicians,
  ToggleTechnicianStatus,
  CreateTechnician,
  GetTechnician,
  EditTechnician,
  UpdateKycStatus,
  AddDocument,
  TechnicianHistory,
  GETAvailableTechnicians,
  CompleteProfile,
  GetAttendance,
  MarkAttendance,
  UpdateProfessionalDetails,
};
