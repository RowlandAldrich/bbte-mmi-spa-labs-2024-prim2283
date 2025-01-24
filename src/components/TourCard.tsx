import React, { useState } from 'react';
import {
  Card,
  CardActionArea,
  CardContent,
  Typography,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Box,
  Snackbar,
  Alert,
} from '@mui/material';
import { useTranslation } from 'react-i18next';
import { useAddParticipantToTour } from '../hooks/useParticipants';
import '../style/TourCard.css';

interface TourCardProps {
  id: number;
  name: string;
  startPlace?: string;
  endPlace?: string;
  startTime?: string;
  price: number;
  detailed?: boolean;
  onClick: () => void;
}

function TourCard({
  id,
  name,
  startPlace = '',
  endPlace = '',
  startTime = '',
  price,
  detailed = false,
  onClick,
}: TourCardProps) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [participantName, setParticipantName] = useState('');
  const [age, setAge] = useState<number | ''>('');
  const [snackbar, setSnackbar] = useState<{ open: boolean; message: string; severity: 'success' | 'error' }>({
    open: false,
    message: '',
    severity: 'success',
  });
  const addParticipantMutation = useAddParticipantToTour(id);

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setParticipantName('');
    setAge('');
  };

  const handleSnackbarClose = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  const handleSubmit = () => {
    if (participantName && age) {
      addParticipantMutation.mutate(
        { participantName, age: Number(age), tourId: id },
        {
          onSuccess: () => {
            handleClose();
            setSnackbar({
              open: true,
              message: t('successfullyJoined'),
              severity: 'success',
            });
          },
          onError: () => {
            setSnackbar({
              open: true,
              message: t('joinError'),
              severity: 'error',
            });
          },
        },
      );
    }
  };

  return (
    <Card className="tour-card" style={{ marginLeft: '15px', marginRight: '10px' }}>
      <CardActionArea onClick={onClick} data-id={id}>
        <CardContent>
          <Typography variant="h6" component="div">
            {name}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            <strong>{t('price')}:</strong> {price} RON
          </Typography>
          {detailed && (
            <>
              <Typography variant="body2" color="text.secondary">
                <strong>{t('from')}:</strong> {startPlace} <br />
                <strong>{t('to')}:</strong> {endPlace} <br />
                <strong>{t('startTime')}:</strong> {startTime}
              </Typography>
            </>
          )}
        </CardContent>
      </CardActionArea>
      {detailed && (
        <Box textAlign="center" mt={2} mb={2}>
          <Button variant="contained" color="primary" onClick={handleOpen}>
            {t('joinTour')}
          </Button>
        </Box>
      )}

      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>{t('joinTour')}</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            label={t('fullName')}
            type="text"
            fullWidth
            value={participantName}
            onChange={(e) => setParticipantName(e.target.value)}
          />
          <TextField
            margin="dense"
            label={t('age')}
            type="number"
            fullWidth
            value={age}
            onChange={(e) => setAge(e.target.value ? Number(e.target.value) : '')}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose} color="secondary">
            {t('cancel')}
          </Button>
          <Button onClick={handleSubmit} color="primary" disabled={!participantName || !age}>
            {t('confirm')}
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={handleSnackbarClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert onClose={handleSnackbarClose} severity={snackbar.severity} sx={{ width: '100%' }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Card>
  );
}

export default TourCard;
