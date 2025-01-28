import axios from 'axios';
import { Tour } from '../interface/Tour';

// axios peldany
const api = axios.create({
  baseURL: 'http://localhost:8080/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// egy tura letrehozasa
export const createTour = async (tour: Omit<Tour, 'id'>): Promise<Tour> => {
  const response = await api.post('/tours', tour);
  return response.data;
};

// az osszes tura lekerese
export const getAllTours = async (): Promise<Tour[]> => {
  const response = await api.get('/tours');
  return response.data;
};

// egy adott tura lekerese
export const getTourById = async (id: number): Promise<Tour> => {
  const response = await api.get(`/tours/${id}`);
  return response.data;
};

// egy adott tura modositasa
export const updateTour = async (id: number, tour: Omit<Tour, 'id'>): Promise<Tour> => {
  const response = await api.put(`/tours/${id}`, tour);
  return response.data;
};

// egy adott tura torlese
export const deleteTour = async (id: number): Promise<Tour> => {
  const response = await api.delete(`/tours/${id}`);
  return response.data;
};

// turak lekerdezese komplexebb szuressel
export const getFilteredTours = async (filters: {
  name?: string;
  startPlace?: string;
  maxPrice?: number;
}): Promise<Tour[]> => {
  const params = new URLSearchParams(); // szuroparameterek osszegyujtese egy URLSearchParams objektumba
  if (filters.name) params.append('name', filters.name);
  if (filters.startPlace) params.append('startPlace', filters.startPlace);
  if (filters.maxPrice) params.append('maxPrice', String(filters.maxPrice));

  const response = await api.get(`/tours?${params.toString()}`);
  return response.data;
};
