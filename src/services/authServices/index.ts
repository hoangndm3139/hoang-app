import axiosInstance from '../config';

const login = (body: LoginParams): Promise<LoginResponse> => axiosInstance.post('/wp-json/jwt-auth/v1/token', body);
const getMe = (): Promise<any> => axiosInstance.get('/wp-json/wp/v2/users/me');
const deactiveUser = (): Promise<any> => axiosInstance.post('/wp-json/jwt-auth/v1/token/validate');

const authService = {
  login,
  getMe,
  deactiveUser,
};

export default authService;
