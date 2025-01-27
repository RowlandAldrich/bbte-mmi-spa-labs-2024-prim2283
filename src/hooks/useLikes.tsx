import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { likeTour, dislikeTour, getTourLikes } from '../api/likesAPI';

export const useLikeTour = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ userId, tourId }: { userId: number; tourId: number }) => likeTour(userId, tourId),
    onSuccess: (data, { tourId }) => {
      queryClient.setQueryData(['tourLikes', tourId], data);
    },
    onError: (error) => {
      console.error('Error liking tour:', error);
    },
  });
};

export const useDislikeTour = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ userId, tourId }: { userId: number; tourId: number }) => dislikeTour(userId, tourId),
    onSuccess: (data, { tourId }) => {
      queryClient.setQueryData(['tourLikes', tourId], data);
    },
    onError: (error) => {
      console.error('Error disliking tour:', error);
    },
  });
};

export const useTourLikes = (tourId: number) => {
  return useQuery({
    queryKey: ['tourLikes', tourId],
    queryFn: () => getTourLikes(tourId),
    staleTime: 1000 * 60,
  });
};
