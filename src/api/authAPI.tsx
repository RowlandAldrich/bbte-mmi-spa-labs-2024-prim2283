import axios from 'axios';

// axios peldany
const api = axios.create({
  baseURL: 'http://localhost:8080/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// login
export const loginUser = async (username: string, password: string): Promise<{ token: string }> => {
  const response = await api.post('/auth/login', { username, password });
  return response.data;
};

// register
export const registerUser = async (userData: {
  fullName: string;
  username: string;
  email: string;
  password: string;
}): Promise<void> => {
  await api.post('/users/register', userData);
};
