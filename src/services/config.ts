import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import Config from 'react-native-config';
import store from '../store/index'
import { clearUser } from '../store/reducers/userSlice';

const axiosInstance = axios.create({
  baseURL: Config.BASE_URL ?? 'https://devapp.practice.edoosmart.com',
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

axiosInstance.interceptors.request.use(
  async config => {
    const token = await getTokenFromStorage();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  error => {
    return Promise.reject(error);
  },
);

axiosInstance.interceptors.response.use(
  response => {
    return response.data;
  },
  error => {
    if (error.response) {
      console.error('API Error:', error.response.data);
      if (error.response.data.data.status === 401) {
        handleLogout();
      }
    } else if (error.request) {
      console.error('No response received:', error.request);
    } else {
      console.error('Error setting up request:', error.message);
    }
    return Promise.reject(error);
  },
);

export const getTokenFromStorage = async () => {
  try {
    const token = await AsyncStorage.getItem('access_token');
    return token;
  } catch (error) {
    console.error('Error getting token:', error);
    return null;
  }
};

const handleLogout = async () => {
  await AsyncStorage.removeItem('access_token');
  store.dispatch(clearUser())
};

export default axiosInstance;
