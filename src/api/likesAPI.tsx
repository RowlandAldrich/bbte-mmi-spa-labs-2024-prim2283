import axios from 'axios';

// axios peldany
const api = axios.create({
  baseURL: 'http://localhost:8080/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// egy tura likeolasa
export const likeTour = async (userId: number, tourId: number): Promise<{ likes: number; dislikes: number }> => {
  const response = await api.post(`/tours/${tourId}/like`, null, { params: { userId } });
  return response.data;
};

// egy tura dislikeolasa
export const dislikeTour = async (userId: number, tourId: number): Promise<{ likes: number; dislikes: number }> => {
  const response = await api.post(`/tours/${tourId}/dislike`, null, { params: { userId } });
  return response.data;
};

// lekeri egy adott turahoz tartozo like-okat/dislike-okat
export const getTourLikes = async (tourId: number): Promise<{ likes: number; dislikes: number }> => {
  const response = await api.get(`/tours/${tourId}/likes`);
  return response.data;
};
