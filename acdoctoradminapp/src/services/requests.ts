import { IAMCRequest } from '../utils/entities/interface';
import { Pagination } from './booking';
import { get, post } from './https';

interface AmcRequestsResponse {
  status: boolean;
  data: IAMCRequest[];
  count: number;
  pagination: Pagination;
}

const GETAmcRequests = async ({
  page = 1,
  limit = 10,
  searchQuery = '',
  sortField = '',
  sortOrder = 'DESC',
}: {
  page?: number;
  limit?: number;
  searchQuery?: string;
  sortField?: string;
  sortOrder?: 'ASC' | 'DESC';
}): Promise<AmcRequestsResponse> => {
  // Initialize the base URL
  let url = `/api/v1/admin/lead/list?limit=${limit}&page=${page}`;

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

  // Fetch the response
  const response = await get(url); // Use the previously defined `get` function

  if (response.status == 200) {
    return response.data; // If status is true, return the user data
  } else {
    throw new Error('Failed to fetch users');
  }
};

export { GETAmcRequests };
