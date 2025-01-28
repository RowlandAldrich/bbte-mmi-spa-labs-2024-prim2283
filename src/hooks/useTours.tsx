import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { createTour, getAllTours, getTourById, updateTour, deleteTour, getFilteredTours } from '../api/toursAPI';
import { Tour } from '../interface/Tour';

// hook turak lekeresehez, opcionális szurokkel.
export const useTours = (filters?: { name?: string; startPlace?: string; maxPrice?: number }) => {
  return useQuery({
    queryKey: filters ? ['tours', filters] : ['tours'],
    // ha vannak szurok, akkor azokat a cache kulcs reszeve tesszuk, kulonben csak 'tours'.

    queryFn: () => (filters ? getFilteredTours(filters) : getAllTours()),
    // ha vannak szurok, akkor a szurt turakat kerjuk le, kulonben az osszes turat.
  });
};

// hook egy adott tura lekeresehez.
export const useTour = (id: number, options?: { enabled?: boolean }) => {
  return useQuery({
    queryKey: ['tour', id],
    // cache kulcs, amely az adott tura ID-jat tartalmazza.

    queryFn: () => getTourById(id),
    // az adott tura lekerese az API-bol.

    enabled: options?.enabled !== false,
    // A lekeres engedelyezese vagy tiltasa az 'enabled' opcio alapjan.
  });
};

// Hook uj tura letrehozasahoz.
export const useCreateTour = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (tour: Omit<Tour, 'id'>) => createTour(tour),
    // mutacio fuggveny, amely az uj turat letrehozza (id nelkul).

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tours'] });
      // a turak cache invalidalasa a friss adatok lekerezesere.
    },
  });
};

// hook egy tura modositashoz.
export const useUpdateTour = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: { id: number; tour: Omit<Tour, 'id'> }) => updateTour(data.id, data.tour),
    // mutacio fuggveny, amely az adott tura adatait modositja.

    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: ['tours'] });
      // a turak cache invalidalasa.

      queryClient.invalidateQueries({ queryKey: ['tour', id] });
      // az adott tura cache invalidalasa.
    },
  });
};

// hook egy tura torlesehez.
export const useDeleteTour = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => deleteTour(id),
    // a mutacio fuggveny, amely torli az adott turat az ID alapjan.

    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: ['tours'] });
      // a turak cache invalidalasa.

      queryClient.invalidateQueries({ queryKey: ['tour', id] });
      // az adott tura cache invalidalasa.
    },
  });
};
