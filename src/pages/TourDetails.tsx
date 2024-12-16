import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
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
    <div>
      {/* Use TourCard to display tour details */}
      <TourCard
        id={tour.id}
        name={tour.name}
        startPlace={tour.startPlace}
        endPlace={tour.endPlace}
        startTime={tour.startTime}
        price={tour.price}
        onClick={() => {
          console.log(`Viewing tour ${tour.name}`);
        }}
      />
      <div style={{ marginTop: '16px' }}>
        <Link to={`/tours/${id}/edit`} style={{ marginRight: '8px' }}>
          <button type="button" style={{ padding: '8px 16px' }}>
            Edit Tour
          </button>
        </Link>
        <button
          type="button"
          onClick={handleDelete}
          style={{
            padding: '8px 16px',
            backgroundColor: '#f44336',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
          }}
        >
          Delete Tour
        </button>
      </div>
    </div>
  );
}

export default TourDetails;
