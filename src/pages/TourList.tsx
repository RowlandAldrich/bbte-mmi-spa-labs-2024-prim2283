import React, { useState, useEffect } from 'react';
import { Grid, Typography, Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useTours } from '../hooks/useTours';
import TourCard from '../components/TourCard';
import FilterBar from '../components/FilterBar';
import '../style/TourList.css';

function TourList({ searchQuery }: { searchQuery: string }) {
  const [filters, setFilters] = useState<{ name?: string; startPlace?: string; maxPrice?: number }>({}); // allapot a szuresi feltetelek tarolasara.
  const [filteredTours, setFilteredTours] = useState([]); // allapot a szurt turak tarolasara.
  const { data: tours, isLoading, isError } = useTours(filters); // hook a turak adatainak betoltesere, a szuresi feltetelek alapjan.
  const navigate = useNavigate();
  const { t } = useTranslation();

  useEffect(() => {
    if (tours) {
      const lowerCaseQuery = searchQuery.toLowerCase();
      const searchFiltered = tours.filter((tour) => tour.name.toLowerCase().includes(lowerCaseQuery));
      setFilteredTours(searchFiltered);
    }
  }, [tours, searchQuery]);

  const handleFilter = (newFilters: { name?: string; startPlace?: string; maxPrice?: number }) => {
    setFilters(newFilters);
    // a szuresi feltetelek frissitese.
  };

  if (isLoading) return <Typography>{t('loading')}</Typography>;

  if (isError) return <Typography>{t('errorLoadingTours')}</Typography>;

  return (
    <Box>
      <FilterBar onFilter={handleFilter} />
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
    </Box>
  );
}

export default TourList;
