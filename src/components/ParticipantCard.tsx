import React from 'react';
import { Card, CardContent, Typography, IconButton } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import '../style/ParticipantCard.css';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/AuthContext';
import { useDeleteParticipantFromTour } from '../hooks/useParticipants';
import { hasRole } from '../util/utilFunctions';
import { ParticipantProps } from '../interface/Participant';

function ParticipantCard({ id, participantName, age, tourId }: ParticipantProps) {
  const { t } = useTranslation();
  const { user } = useAuth(); // az aktualis felhasznaloi adatok lekerese az authentikacios contextbol.
  const deleteParticipantMutation = useDeleteParticipantFromTour(tourId); // mutacio letrehozasa a resztvevo torlesehez.

  const handleDelete = () => {
    deleteParticipantMutation.mutate(id, {
      // torles
      onSuccess: () => {},
      onError: () => {
        console.log('Error in deleting participant');
      },
    });
  };

  return (
    <Card className="participant-card" style={{ marginLeft: '15px', marginRight: '10px', position: 'relative' }}>
      <CardContent>
        <Typography variant="h6" component="div">
          {participantName}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          <strong>{t('age')}:</strong> {age}
        </Typography>
        {hasRole(user, 'ADMIN') && (
          <IconButton
            onClick={handleDelete}
            sx={{
              position: 'absolute',
              top: 8,
              right: 8,
            }}
            color="error"
          >
            <DeleteIcon />
          </IconButton>
        )}
      </CardContent>
    </Card>
  );
}

export default ParticipantCard;
