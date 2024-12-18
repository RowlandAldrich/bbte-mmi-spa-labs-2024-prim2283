import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Button, Box } from '@mui/material';
import { useTour, useDeleteTour } from '../hooks/useTours';
import TourCard from '../components/TourCard';

function TourDetails() {
  const { id } = useParams<{ id: string }>();
  const { data: tour, isLoading, isError } = useTour(Number(id));
  const deleteTourMutation = useDeleteTour();
  const navigate = useNavigate();

  const handleDelete = () => {
    deleteTourMutation.mutate(Number(id), {
      onSuccess: () => {
        navigate('/');
      },
    });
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
      <Box mt={2}>
        <Link to={`/tours/${id}/edit`} style={{ textDecoration: 'none', marginRight: '8px' }}>
          <Button variant="contained" color="primary">
            Edit Tour
          </Button>
        </Link>
        <Button variant="contained" color="error" onClick={handleDelete} sx={{ marginLeft: '8px' }}>
          Delete Tour
        </Button>
      </Box>
    </Box>
  );
}

export default TourDetails;
