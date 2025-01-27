import React, { useState, useEffect } from 'react';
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
  IconButton,
} from '@mui/material';
import ThumbUpIcon from '@mui/icons-material/ThumbUp';
import ThumbDownIcon from '@mui/icons-material/ThumbDown';
import { useTranslation } from 'react-i18next';
import {
  useAddParticipantToTour,
  useDeleteParticipantFromTour,
  useGetParticipantsByTour,
} from '../hooks/useParticipants';
import { useTourLikes, useLikeTour, useDislikeTour } from '../hooks/useLikes';
import '../style/TourCard.css';
import { hasRole } from '../util/utilFunctions';
import { useAuth } from '../context/AuthContext';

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
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const [age, setAge] = useState<number | ''>('');
  const [isParticipant, setIsParticipant] = useState(false);
  const [participantId, setParticipantId] = useState<number | null>(null);
  const [snackbar, setSnackbar] = useState<{ open: boolean; message: string; severity: 'success' | 'error' }>({
    open: false,
    message: '',
    severity: 'success',
  });

  const { data: participants } = useGetParticipantsByTour(id);
  const addParticipantMutation = useAddParticipantToTour(id);
  const deleteParticipantMutation = useDeleteParticipantFromTour(id);

  const { data: likesData } = useTourLikes(id);
  const likeMutation = useLikeTour();
  const dislikeMutation = useDislikeTour();

  useEffect(() => {
    if (user && participants) {
      const participant = participants.find((p) => p.participantName === user.fullName);
      if (participant) {
        setIsParticipant(true);
        setParticipantId(participant.id);
      } else {
        setIsParticipant(false);
        setParticipantId(null);
      }
    }
  }, [user, participants]);

  const handleLike = () => {
    likeMutation.mutate({ userId: user.id, tourId: id });
  };

  const handleDislike = () => {
    dislikeMutation.mutate({ userId: user.id, tourId: id });
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setAge('');
  };

  const handleSnackbarClose = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  const handleJoinTour = () => {
    if (age) {
      addParticipantMutation.mutate(
        { participantName: user.fullName, age: Number(age), tourId: id, userId: user.id },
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

  const handleLeaveTour = () => {
    if (participantId) {
      deleteParticipantMutation.mutate(participantId, {
        onSuccess: () => {
          setSnackbar({
            open: true,
            message: t('successfullyLeft'),
            severity: 'success',
          });
        },
        onError: () => {
          setSnackbar({
            open: true,
            message: t('leaveError'),
            severity: 'error',
          });
        },
      });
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
      <Box display="flex" justifyContent="space-between" alignItems="center" padding="8px">
        <Box>
          <IconButton onClick={handleLike} color="primary">
            <ThumbUpIcon />
          </IconButton>
          <Typography component="span" variant="body2" style={{ marginLeft: '5px' }}>
            {likesData?.likes ?? 0}
          </Typography>
        </Box>
        <Box>
          <IconButton onClick={handleDislike} color="secondary">
            <ThumbDownIcon />
          </IconButton>
          <Typography component="span" variant="body2" style={{ marginLeft: '5px' }}>
            {likesData?.dislikes ?? 0}
          </Typography>
        </Box>
      </Box>
      {detailed && (hasRole(user, 'ADMIN') || hasRole(user, 'USER')) && (
        <Box textAlign="center" mt={2} mb={2}>
          {!isParticipant ? (
            <Button variant="contained" color="primary" onClick={handleOpen}>
              {t('joinTour')}
            </Button>
          ) : (
            <Button variant="contained" color="secondary" onClick={handleLeaveTour}>
              {t('leaveTour')}
            </Button>
          )}
        </Box>
      )}

      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>{t('joinTour')}</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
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
          <Button onClick={handleJoinTour} color="primary" disabled={!age}>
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
