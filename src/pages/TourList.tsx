import React, { useState, useEffect } from 'react';
import { Grid, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useTours } from '../hooks/useTours';
import TourCard from '../components/TourCard';
import '../style/TourList.css';

function TourList({ searchQuery }: { searchQuery: string }) {
  const { data: tours, isLoading, isError } = useTours();
  const [filteredTours, setFilteredTours] = useState([]);
  const navigate = useNavigate();
  const { t } = useTranslation();

  useEffect(() => {
    if (tours) {
      const lowerCaseQuery = searchQuery.toLowerCase();
      setFilteredTours(tours.filter((tour) => tour.name.toLowerCase().includes(lowerCaseQuery)));
    }
  }, [tours, searchQuery]);

  if (isLoading) return <Typography>Loading...</Typography>;
  if (isError) return <Typography>Error loading tours!</Typography>;

  return (
    <div>
      <div className="cards-Container">
        <Grid container spacing={2}>
          {filteredTours.length > 0 ? (
            filteredTours.map((tour) => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={tour.id}>
                <TourCard
                  id={tour.id}
                  name={tour.name}
                  price={tour.price}
                  onClick={() => navigate(`/tours/${tour.id}`)}
                />
              </Grid>
            ))
          ) : (
            <Typography style={{ textAlign: 'center', marginTop: '20px', marginLeft: '45%' }}>
              {t('noTours')}
            </Typography>
          )}
        </Grid>
      </div>
    </div>
  );
}

export default TourList;
