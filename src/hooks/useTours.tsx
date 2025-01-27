import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Tour, createTour, getAllTours, getTourById, updateTour, deleteTour, getFilteredTours } from '../api/toursAPI';

export const useTours = (filters?: { name?: string; startPlace?: string; maxPrice?: number }) => {
  return useQuery({
    queryKey: filters ? ['tours', filters] : ['tours'],
    queryFn: () => (filters ? getFilteredTours(filters) : getAllTours()),
  });
};

export const useTour = (id: number, options?: { enabled?: boolean }) => {
  return useQuery({
    queryKey: ['tour', id],
    queryFn: () => getTourById(id),
    enabled: options?.enabled !== false,
  });
};

export const useCreateTour = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (tour: Omit<Tour, 'id'>) => createTour(tour),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tours'] });
    },
  });
};

export const useUpdateTour = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: { id: number; tour: Omit<Tour, 'id'> }) => updateTour(data.id, data.tour),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: ['tours'] });
      queryClient.invalidateQueries({ queryKey: ['tour', id] });
    },
  });
};

export const useDeleteTour = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => deleteTour(id),
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: ['tours'] });
      queryClient.invalidateQueries({ queryKey: ['tour', id] });
    },
  });
};
