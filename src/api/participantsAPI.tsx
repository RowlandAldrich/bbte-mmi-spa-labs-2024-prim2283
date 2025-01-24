import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8080/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

export interface Participant {
  id: number;
  participantName: string;
  age: number;
  tourId: number;
}

export const getParticipantByTour = async (tourId: number): Promise<Participant[]> => {
  const response = await api.get(`/tours/${tourId}/participants`);
  return response.data;
};

export const addParticipantToTour = async (
  tourId: number,
  participant: Omit<Participant, 'id'>,
): Promise<Participant> => {
  const response = await api.post(`/tours/${tourId}/participants`, participant);
  return response.data;
};

export const deleteParticipantFromTour = async (tourId: number, participantId: number): Promise<void> => {
  await api.delete(`/tours/${tourId}/participants/${participantId}`);
};
