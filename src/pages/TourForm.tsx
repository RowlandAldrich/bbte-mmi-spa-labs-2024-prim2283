import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { TextField, Button, Box, Typography } from '@mui/material';
import { useCreateTour, useUpdateTour, useTour } from '../hooks/useTours';
import './TourForm.css';

function TourForm() {
  const { id } = useParams<{ id: string }>();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const { data: existingTour } = useTour(Number(id), { enabled: isEdit });
  const createTourMutation = useCreateTour();
  const updateTourMutation = useUpdateTour();

  const [formData, setFormData] = useState({
    name: '',
    startPlace: '',
    endPlace: '',
    startTime: '',
    price: 0,
  });

  useEffect(() => {
    if (isEdit && existingTour) {
      setFormData(existingTour);
    }
  }, [isEdit, existingTour]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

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

  return (
    <div className="form-Container-parent">
      <div className="form-Container">
        <Box component="form" onSubmit={handleSubmit} sx={{ maxWidth: 400, mx: 'auto', mt: 4 }}>
          <Typography variant="h5" component="h1" gutterBottom>
            {isEdit ? 'Edit Tour' : 'Create Tour'}
          </Typography>
          <TextField
            fullWidth
            margin="normal"
            label="Name"
            variant="outlined"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
          <TextField
            fullWidth
            margin="normal"
            label="Start Place"
            variant="outlined"
            value={formData.startPlace}
            onChange={(e) => setFormData({ ...formData, startPlace: e.target.value })}
          />
          <TextField
            fullWidth
            margin="normal"
            label="End Place"
            variant="outlined"
            value={formData.endPlace}
            onChange={(e) => setFormData({ ...formData, endPlace: e.target.value })}
          />
          <TextField
            fullWidth
            margin="normal"
            label="Start Time"
            variant="outlined"
            value={formData.startTime}
            onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
          />
          <TextField
            fullWidth
            margin="normal"
            label="Price"
            type="number"
            variant="outlined"
            value={formData.price}
            onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
          />
          <Button type="submit" variant="contained" color="primary" fullWidth sx={{ mt: 2 }}>
            {isEdit ? 'Update Tour' : 'Create Tour'}
          </Button>
        </Box>
      </div>
    </div>
  );
}

export default TourForm;
