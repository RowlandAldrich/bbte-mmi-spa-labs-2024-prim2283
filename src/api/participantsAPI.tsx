import axios from 'axios';
import { Participant } from '../interface/Participant';

// axios peldany
const api = axios.create({
  baseURL: 'http://localhost:8080/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// egy tura resztvevoi
export const getParticipantByTour = async (tourId: number): Promise<Participant[]> => {
  const response = await api.get(`/tours/${tourId}/participants`);
  return response.data;
};

// egy uj resztvevo hozzaadasa egy turahoz
export const addParticipantToTour = async (tourId: number, participant: Omit<Participant, 'id'>) => {
  const response = await api.post(`/tours/${tourId}/participants`, participant);
  return response.data;
};

// torlunk egy adott resztvevot egy adott turabol
export const deleteParticipantFromTour = async (tourId: number, participantId: number): Promise<void> => {
  await api.delete(`/tours/${tourId}/participants/${participantId}`);
};
