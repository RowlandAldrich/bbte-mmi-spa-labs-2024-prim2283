import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTours } from '../hooks/useTours';
import TourCard from '../components/TourCard';

function TourList() {
  const { data: tours, isLoading, isError } = useTours();
  const navigate = useNavigate();

  if (isLoading) return <div>Loading...</div>;
  if (isError) return <div>Error loading tours!</div>;

  return (
    <div>
      <h1>Tour List</h1>
      <Link to="/tours/new">Create New Tour</Link>
      <div>
        {tours?.map((tour) => (
          <TourCard
            key={tour.id}
            id={tour.id}
            name={tour.name}
            startPlace={tour.startPlace}
            endPlace={tour.endPlace}
            startTime={tour.startTime}
            price={tour.price}
            onClick={() => navigate(`/tours/${tour.id}`)}
          />
        ))}
      </div>
    </div>
  );
}

export default TourList;
