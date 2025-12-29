// withUserAuth.tsx
import React from 'react';
import { useAuth } from '../store/AuthContext';
import { useNavigate } from 'react-router-dom';
import { PostLogin } from '../services/admin';

// Define the props for the HOC
interface WithUserAuthProps {
  onLogin?: (userName: string, userPassword: string) => Promise<any>;
  onLogout?: () => void;
}

// Higher-Order Component
const withUserAuth = <P extends object>(
  WrappedComponent: React.ComponentType<P & WithUserAuthProps>
) => {
  return (props: P) => {
    const { authState, login, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogin = async (userName: string, userPassword: string) => {
      // Simulated API call

      const response = await PostLogin({
        email: userName,
        password: userPassword,
      });

      if (response) {
        const token = response.assessToken;
        const userType = 'devadmin';
        const userId = userName;
        const result = await login(token, userName, userType, userId);

        if (!!result) {
          return { status: true, message: 'Logged In Successfully' };
        } else {
          throw Error('Loggin Failed');
        }
      }
    };

    const handleLogOut = () => {
      logout();
      setTimeout(() => {
        navigate('/');
      }, 1000);
    };

    return (
      <WrappedComponent
        {...(props as P)}
        authState={authState}
        onLogin={handleLogin}
        onLogout={handleLogOut}
      />
    );
  };
};

// Simulated API call for login
const fakeApiLogin = (userName: string, userPassword: string) => {
  return new Promise<{
    success: boolean;
    token: string;
    userType: string;
    userId: string;
  }>((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        token: 'fakeToken123',
        userType: 'admin', // or 'user'
        userId: '12345',
      });
    }, 1000);
  });
};

export default withUserAuth;
