import React from 'react';
import { Box, Button, Typography, List, ListItem, ListItemText, Divider } from '@mui/material';
import { useUnreadNotifications, useMarkNotificationsAsRead } from '../hooks/useNotifications';

function NotificationBar({ userId }: { userId: number }) {
  const { data: notifications, refetch } = useUnreadNotifications(userId);
  // lekeri az olvasatlan ertesiteseket az adott felhasznalohoz es lehetove teszi azok ujrakereset.

  const markAsReadMutation = useMarkNotificationsAsRead(); // mutacio az ertesitesek olvasottkent jelolesehez.

  const handleMarkAsRead = () => {
    if (notifications?.length) {
      // ha vannak olvasatlan ertesitesek, futtatjuk a mutaciot.
      markAsReadMutation.mutate(
        notifications.map((n) => n.id),
        {
          onSuccess: () => {
            refetch(); // frissitem a listat
          },
        },
      );
    }
  };

  return (
    <Box
      sx={{
        border: '1px solid gray',
        borderRadius: '8px',
        p: 2,
        mb: 3,
      }}
    >
      <Typography variant="h6" gutterBottom>
        Notifications
      </Typography>
      {notifications && notifications.length > 0 ? (
        // Ha vannak olvasatlan ertesitesek, megjelenitjuk azokat.
        <>
          <List>
            {notifications.map((n) => (
              <React.Fragment key={n.id}>
                {/* Minden ertesites listaelementkent jelenik meg. */}
                <ListItem>
                  <ListItemText
                    primary={n.message} // az ertesites uzenete.
                    secondary={new Date(n.createdAt).toLocaleString()} // Az ertesites letrehozasanak datuma.
                  />
                </ListItem>
                <Divider />
                {/* Valaszto vonal az ertesitesek kozott. */}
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
