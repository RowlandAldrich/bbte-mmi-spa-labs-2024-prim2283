import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8080/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

export interface Tour {
  id: number;
  name: string;
  startPlace: string;
  endPlace: string;
  startTime: string;
  price: number;
}

export const createTour = async (tour: Omit<Tour, 'id'>): Promise<Tour> => {
  const response = await api.post('/tours', tour);
  return response.data;
};

export const getAllTours = async (): Promise<Tour[]> => {
  const response = await api.get('/tours');
  return response.data;
};

export const getTourById = async (id: number): Promise<Tour> => {
  const response = await api.get(`/tours/${id}`);
  return response.data;
};

export const updateTour = async (id: number, tour: Omit<Tour, 'id'>): Promise<Tour> => {
  const response = await api.put(`/tours/${id}`, tour);
  return response.data;
};

export const deleteTour = async (id: number): Promise<Tour> => {
  const response = await api.delete(`/tours/${id}`);
  return response.data;
};
