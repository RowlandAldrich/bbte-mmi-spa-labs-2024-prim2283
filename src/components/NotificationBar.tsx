import React from 'react';
import { Box, Button, Typography, List, ListItem, ListItemText, Divider } from '@mui/material';
import { useUnreadNotifications, useMarkNotificationsAsRead } from '../hooks/useNotifications';

function NotificationBar({ userId }: { userId: number }) {
  const { data: notifications, refetch } = useUnreadNotifications(userId);
  const markAsReadMutation = useMarkNotificationsAsRead();

  const handleMarkAsRead = () => {
    if (notifications?.length) {
      markAsReadMutation.mutate(
        notifications.map((n) => n.id),
        {
          onSuccess: () => {
            refetch();
          },
        },
      );
    }
  };

  return (
    <Box sx={{ border: '1px solid gray', borderRadius: '8px', p: 2, mb: 3 }}>
      <Typography variant="h6" gutterBottom>
        Notifications
      </Typography>
      {notifications && notifications.length > 0 ? (
        <>
          <List>
            {notifications.map((n) => (
              <React.Fragment key={n.id}>
                <ListItem>
                  <ListItemText primary={n.message} secondary={new Date(n.createdAt).toLocaleString()} />
                </ListItem>
                <Divider />
              </React.Fragment>
            ))}
          </List>
          <Box textAlign="center" mt={2}>
            <Button variant="contained" color="primary" onClick={handleMarkAsRead}>
              Mark all as read
            </Button>
          </Box>
        </>
      ) : (
        <Typography variant="body1" color="textSecondary">
          No new notifications
        </Typography>
      )}
    </Box>
  );
}

export default NotificationBar;
