import AsyncStorage from '@react-native-async-storage/async-storage';
import React, {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useCommonToast } from '../components/Toast';
import authService from '../services/authServices';
import { getTokenFromStorage } from '../services/config';
import { clearUser, setUser } from '../store/reducers/userSlice';
import { RootState } from '../store';

type AuthContextType = {
  isSignedIn: boolean;
  isLoading: boolean;
  isLoadApp: boolean;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
};
const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const user = useSelector((state: RootState) => state.user);
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadApp, setIsLoadApp] = useState(true);

  const [isSignedIn, setIsSignedIn] = useState(false);
  const toast = useCommonToast();

  useEffect(() => {
    const checkAccessToken = async () => {
      try {
        const token = await getTokenFromStorage();
        setIsSignedIn(!!token);
      } catch (error) {
        setIsSignedIn(false);
      } finally {
        setIsLoading(false);
        setIsLoadApp(false);
      }
    };

    checkAccessToken();
  }, [user]);

  const login = async (username: string, password: string) => {
    try {
      setIsLoading(true);
      const res = await authService.login({ username, password });
      await AsyncStorage.setItem('access_token', res.token);
      const userInfo = await authService.getMe();
      dispatch(
        setUser({
          token: res.token,
          user_id: userInfo.id,
          user_email: res.user_email,
          user_nicename: res.user_nicename,
          user_display_name: res.user_display_name,
        }),
      );
      setIsLoading(false);
      setIsSignedIn(true);
    } catch (error) {
      toast.error('Something went wrong');
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    try {
      await AsyncStorage.removeItem('access_token');
      dispatch(clearUser());
      setIsSignedIn(false);
    } catch (error) {
      console.error('Error during logout:', error);
    }
  };

  return (
    <AuthContext.Provider
      value={{ isLoadApp, isLoading, isSignedIn, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }

  return context;
};
