import api from '../api/axiosInstance';

export const loginService = async (email, password) => {
  const response = await api.post('/auth/login', { email, password });
  return response.data;
};
