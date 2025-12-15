import api from './axios';

export const login = async (email: string, password: string) => {
  const res = await api.post('/auth/login', { email, password });
  localStorage.setItem('token', res.data.access_token);
};

export const register = async (email: string, username: string, password: string) => {
  await api.post('/auth/signup', { email, username, password });
};

export const logout = () => {
  localStorage.removeItem('token');
};
