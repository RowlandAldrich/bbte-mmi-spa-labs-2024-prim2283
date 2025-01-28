import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { TextField, Button, Box, Typography, Snackbar, Alert } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { useCreateTour, useUpdateTour, useTour } from '../hooks/useTours';
import '../style/TourForm.css';

function TourForm() {
  const { id } = useParams<{ id: string }>();
  // Az URL-bol lekeri az id parametert, amelybol megallapithato, hogy szerkesztes vagy letrehozas tortenik.
  const isEdit = Boolean(id); // Igaz, ha az id param meg van adva (szerkesztes mod).
  const navigate = useNavigate();
  const { data: existingTour } = useTour(Number(id), { enabled: isEdit }); // Hook a letezo tura adatainak lekeresehez (csak ha szerkesztes modban van).
  const createTourMutation = useCreateTour(); // Hook a tura letrehozasahoz.
  const updateTourMutation = useUpdateTour(); // Hook a tura modositashoz.
  const { t } = useTranslation();
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [snackbarSeverity, setSnackbarSeverity] = useState<'success' | 'error'>('success');
  const [formData, setFormData] = useState({
    // Allapot a tura adatainak tarolasara (pl. nev, kezdeti hely, ar).
    name: '',
    startPlace: '',
    endPlace: '',
    startTime: '',
    price: 0,
  });

  useEffect(() => {
    if (isEdit && existingTour) {
      setFormData(existingTour);
      // Ha szerkesztes modban van, a letezo tura adatai bekerulnek az allapotba.
    }
  }, [isEdit, existingTour]);
  // A letezo tura adatainak figyelese, ha azok betoltodnek.

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Az alapertelmezett form-elkuldest megakadalyozza.

    if (!formData.name || !formData.startPlace || !formData.endPlace || !formData.startTime || formData.price <= 0) {
      setSnackbarMessage(t('allFieldRequired'));
      setSnackbarSeverity('error');
      setSnackbarOpen(true);
      return;
    }

    if (isEdit) {
      updateTourMutation.mutate(
        { id: Number(id), tour: formData },
        {
          onSuccess: () => {
            navigate(`/tours/${id}`);
          },
        },
      );
    } else {
      createTourMutation.mutate(formData, {
        onSuccess: () => {
          navigate('/');
        },
      });
    }
  };

  const handleSnackbarClose = () => {
    setSnackbarOpen(false);
  };

  return (
    <div className="form-Container-parent">
      <div className="form-Container">
        <Box component="form" onSubmit={handleSubmit} sx={{ maxWidth: 400, mx: 'auto', mt: 4 }}>
          <Typography variant="h5" component="h1" gutterBottom>
            {isEdit ? t('editTour') : t('createTour')}
          </Typography>
          <TextField
            fullWidth
            margin="normal"
            label={t('tourName')}
            variant="outlined"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
          <TextField
            fullWidth
            margin="normal"
            label={t('from')}
            variant="outlined"
            value={formData.startPlace}
            onChange={(e) => setFormData({ ...formData, startPlace: e.target.value })}
          />
          <TextField
            fullWidth
            margin="normal"
            label={t('to')}
            variant="outlined"
            value={formData.endPlace}
            onChange={(e) => setFormData({ ...formData, endPlace: e.target.value })}
          />
          <TextField
            fullWidth
            margin="normal"
            label={t('startTime')}
            variant="outlined"
            value={formData.startTime}
            onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
          />
          <TextField
            fullWidth
            margin="normal"
            label={t('price')}
            type="number"
            variant="outlined"
            value={formData.price}
            onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
          />
          <Button type="submit" variant="contained" color="primary" fullWidth sx={{ mt: 2 }}>
            {isEdit ? t('editTour') : t('createTour')}
          </Button>
        </Box>
      </div>
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={3000}
        onClose={handleSnackbarClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert onClose={handleSnackbarClose} severity={snackbarSeverity} sx={{ width: '100%' }}>
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </div>
  );
}

export default TourForm;
