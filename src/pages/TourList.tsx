import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Grid, Typography, Button } from '@mui/material';
import { useTours } from '../hooks/useTours';
import TourCard from '../components/TourCard';

function TourList() {
  const { data: tours, isLoading, isError } = useTours();
  const navigate = useNavigate();

  if (isLoading) return <Typography>Loading...</Typography>;
  if (isError) return <Typography>Error loading tours!</Typography>;

  return (
    <div>
      <Typography variant="h4" gutterBottom>
        Tour List
      </Typography>
      <Button variant="contained" color="primary" component={Link} to="/tours/new" style={{ marginBottom: '16px' }}>
        New Tour
      </Button>
      <Grid container spacing={2}>
        {tours?.map((tour) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={tour.id}>
            <TourCard id={tour.id} name={tour.name} price={tour.price} onClick={() => navigate(`/tours/${tour.id}`)} />
          </Grid>
        ))}
      </Grid>
    </div>
  );
}

export default TourList;
