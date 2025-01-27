import { useQuery, useMutation } from '@tanstack/react-query';
import { getUnreadNotifications, markNotificationsAsRead } from '../api/notificationsAPI';

export const useUnreadNotifications = (userId: number) => {
  return useQuery({
    queryKey: ['notifications', 'unread', userId],
    queryFn: () => getUnreadNotifications(userId),
  });
};

export const useMarkNotificationsAsRead = () => {
  return useMutation<void, Error, number[]>({
    mutationFn: (notificationIds) => markNotificationsAsRead(notificationIds),
  });
};
