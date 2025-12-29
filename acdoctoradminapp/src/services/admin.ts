import { AxiosError } from 'axios';
import { post } from './https'; // Import the reusable POST method

interface LoginResponse {
  status: boolean;
  message: string;
  assessToken: string;
  refreshToken?: string;
}

const PostLogin = async ({
  email,
  password,
}: {
  email: string;
  password: string;
}): Promise<LoginResponse> => {
  try {
    const response = await post('/api/v1/admin/login', { email, password });
    if (response.status == 200) {
      return response.data;
    } else {
      throw Error('Login Failed');
    }
  } catch (error) {
    const errorMessage =
      error instanceof AxiosError
        ? error.response?.data?.message || 'An error occurred during login.'
        : 'An unknown error occurred. Please try again later.';
    throw new Error(errorMessage);
  }
};

export { PostLogin };
