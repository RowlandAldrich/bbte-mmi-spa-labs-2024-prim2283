import axios from 'axios';

// axios peldany
const api = axios.create({
  baseURL: 'http://localhost:8080/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// olvasatlan ertesitesek lekerese egy adott felhasznalo szamara
export const getUnreadNotifications = async (userId: number) => {
  const response = await api.get(`/notifications/unread?userId=${userId}`);
  return response.data;
};

// ertesitesek olvasottkent jelolese
export const markNotificationsAsRead = async (notificationIds: number[]) => {
  await api.post('/notifications/markAsRead', notificationIds);
};
