import { useQuery, useMutation } from '@tanstack/react-query';
import { getUnreadNotifications, markNotificationsAsRead } from '../api/notificationsAPI';

// hook olvasatlan ertesitesek lekeresehez egy adott felhasznalohoz.
export const useUnreadNotifications = (userId: number) => {
  return useQuery({
    queryKey: ['notifications', 'unread', userId],
    // cache kulcs, amely a notifications es unread kifejezeseket tartalmazza, valamint a felhasznalo azonositojat.

    queryFn: () => getUnreadNotifications(userId),
    // fuggveny, amely az olvasatlan ertesiteseket lekeri az adott userId alapjan.
  });
};

// hook ertesitesek olvasottkent jelolesehez.
export const useMarkNotificationsAsRead = () => {
  return useMutation<void, Error, number[]>({
    mutationFn: (notificationIds) => markNotificationsAsRead(notificationIds),
    // fuggveny, amely az adott notificationIds tomb alapjan jeloli az ertesiteseket olvasottkent.
  });
};
