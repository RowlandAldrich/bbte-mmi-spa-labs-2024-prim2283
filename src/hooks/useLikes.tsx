import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { likeTour, dislikeTour, getTourLikes } from '../api/likesAPI';

// Hook a túra like-olására.
export const useLikeTour = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ userId, tourId }: { userId: number; tourId: number }) => likeTour(userId, tourId),
    // A likeTour API hívás indítása, amely a userId-t és a tourId-t használja.

    onSuccess: (data, { tourId }) => {
      // Sikeres like esetén a cache frissítése az adott túrához tartozó like-ok adataival.
      queryClient.setQueryData(['tourLikes', tourId], data);
    },
    onError: (error) => {
      console.error('Error liking tour:', error);
    },
  });
};

// Hook a túra dislike-olására.
export const useDislikeTour = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ userId, tourId }: { userId: number; tourId: number }) => dislikeTour(userId, tourId),
    // A dislikeTour API hívás indítása a megadott userId és tourId értékekkel.

    onSuccess: (data, { tourId }) => {
      // Sikeres dislike esetén a cache frissítése az adott túrához tartozó like-ok adataival.
      queryClient.setQueryData(['tourLikes', tourId], data);
    },
    onError: (error) => {
      console.error('Error disliking tour:', error);
    },
  });
};

// Hook egy adott túra like adatainak lekérdezésére.
export const useTourLikes = (tourId: number) => {
  return useQuery({
    queryKey: ['tourLikes', tourId],
    // Az adott túra like-jaihoz tartozó cache kulcs.
    queryFn: () => getTourLikes(tourId),
    // Az API hívás, amely lekéri a túrához tartozó like adatokat.
    staleTime: 1000 * 60,
  });
};
