import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getParticipantByTour, addParticipantToTour, deleteParticipantFromTour } from '../api/participantsAPI';
import { Participant } from '../interface/Participant';

// hook resztvevok lekeresehez egy adott turahoz.
export const useGetParticipantsByTour = (tourId: number) => {
  return useQuery({
    queryKey: ['participants', tourId], // cache kulcs

    queryFn: () => getParticipantByTour(tourId), // fuggveny, amely az adott turahoz tartozo resztvevoket lekeri az API-bol.
  });
};

// hook egy resztvevo hozzaadasahoz egy adott turahoz.
export const useAddParticipantToTour = (tourId: number) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (participant: Omit<Participant, 'id'>) => addParticipantToTour(tourId, participant),
    // fuggveny, amely az adott resztvevot hozzaadja a turahoz.

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['participants', tourId] });
      // a cache invalidalasa az adott tura resztvevoinek lekeresehez, hogy a friss adatok jelenjenek meg.
    },
  });
};

// hook egy resztvevo torlesehez egy adott turabol.
export const useDeleteParticipantFromTour = (tourId: number) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (participantId: number) => deleteParticipantFromTour(tourId, participantId),
    // fuggveny, amely torli az adott resztvevot a turabol.

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['participants', tourId] });
      // cache invalidalasa az adott tura resztvevoinek lekeresehez, hogy a friss adatok jelenjenek meg.
    },
  });
};
