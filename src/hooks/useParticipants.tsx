import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  Participant,
  getParticipantByTour,
  addParticipantToTour,
  deleteParticipantFromTour,
} from '../api/participantsAPI';

export const useGetParticipantsByTour = (tourId: number) => {
  return useQuery({
    queryKey: ['participants', tourId],
    queryFn: () => getParticipantByTour(tourId),
  });
};

export const useAddParticipantToTour = (tourId: number) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (participant: Omit<Participant, 'id'>) => addParticipantToTour(tourId, participant),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['participants', tourId] });
    },
  });
};

export const useDeleteParticipantFromTour = (tourId: number) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (participantId: number) => deleteParticipantFromTour(tourId, participantId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['participants', tourId] });
    },
  });
};
