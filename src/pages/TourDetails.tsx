import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Button, Box, Grid } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { useTour, useDeleteTour } from '../hooks/useTours';
import { useGetParticipantsByTour } from '../hooks/useParticipants';
import TourCard from '../components/TourCard';
import ParticipantCard from '../components/ParticipantCard';
import { useAuth } from '../context/AuthContext';
import { hasRole } from '../util/utilFunctions';

function TourDetails() {
  const { id } = useParams<{ id: string }>(); // Az URL-bol lekeri az id parametert.

  const { data: tour, isLoading, isError } = useTour(Number(id)); // Hook a tura adataihoz es azok betoltesi allapotahoz.

  const {
    data: participants,
    isLoading: isParticipantsLoading,
    isError: isParticipantsError,
  } = useGetParticipantsByTour(Number(id)); // Hook a resztvevok lekeresehez es azok betoltesi allapotahoz.

  const deleteTourMutation = useDeleteTour(); // Hook a tura torlesehez.

  const navigate = useNavigate(); // Hook az oldalvaltas kezelesere.

  const { user } = useAuth(); // Az authentikacios contextbol a felhasznaloi adatok lekerese.

  const { t } = useTranslation();

  const handleDelete = () => {
    deleteTourMutation.mutate(Number(id), {
      onSuccess: () => {
        navigate('/');
      },
    });
  };

  const renderParticipants = () => {
    if (isParticipantsLoading) return <div>Loading participants...</div>;
    if (isParticipantsError) return <div>Error loading participants!</div>;

    return (
      <Box mt={2}>
        <h2 style={{ textAlign: 'center', color: '#bfc1c7' }}>{t('participant')}</h2>
        {participants && participants.length > 0 ? (
          <Box>
            <Grid container spacing={2}>
              {participants.map((participant) => (
                <Grid item xs={12} sm={6} md={4} lg={3} key={participant.id}>
                  <ParticipantCard
                    id={participant.id}
                    participantName={participant.participantName}
                    age={participant.age}
                    tourId={Number(id)}
                  />
                </Grid>
              ))}
            </Grid>
          </Box>
        ) : (
          <p style={{ textAlign: 'center', color: '#bfc1c7' }}>{t('noParticipants')}</p>
        )}
      </Box>
    );
  };

  if (isLoading) return <div>Loading...</div>;
  if (isError) return <div>Error loading tour details!</div>;

  return (
    <Box>
      <TourCard
        id={tour.id}
        name={tour.name}
        startPlace={tour.startPlace}
        endPlace={tour.endPlace}
        startTime={tour.startTime}
        price={tour.price}
        detailed
        onClick={() => {
          console.log(`Viewing tour ${tour.name}`);
        }}
      />
      {hasRole(user, 'ADMIN') && (
        <Box mt={2}>
          <Link to={`/tours/${id}/edit`} style={{ textDecoration: 'none', marginRight: '8px', marginLeft: '15px' }}>
            <Button variant="contained" color="primary">
              {t('editTour')}
            </Button>
          </Link>
          <Button variant="contained" color="error" onClick={handleDelete} sx={{ marginLeft: '8px' }}>
            {t('deleteTour')}
          </Button>
        </Box>
      )}
      {renderParticipants()}
      {/* resztvevok megjelenitese */}
    </Box>
  );
}

export default TourDetails;
