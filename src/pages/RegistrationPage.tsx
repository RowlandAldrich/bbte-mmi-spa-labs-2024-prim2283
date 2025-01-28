import React, { useState } from 'react';
import { Box, TextField, Button, Typography, Container, Snackbar, Alert } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { registerUser } from '../api/authAPI';

function RegistrationPage() {
  const [fullName, setFullName] = useState(''); // allapot a teljes nev beviteli mezohöz.
  const [username, setUsername] = useState(''); // Allapot a felhasznalonev beviteli mezohöz.
  const [email, setEmail] = useState(''); // Allapot az email beviteli mezohöz.
  const [password, setPassword] = useState(''); // Allapot a jelszo beviteli mezohöz.
  const [confirmPassword, setConfirmPassword] = useState(''); // Allapot a jelszo megerosites beviteli mezohöz.
  const [snackbarOpen, setSnackbarOpen] = useState(false); // Snackbar nyitott allapotanak kezelese.
  const [snackbarMessage, setSnackbarMessage] = useState(''); // A Snackbar-ban megjeleno uzenet.
  const [snackbarSeverity, setSnackbarSeverity] = useState<'success' | 'error'>('success'); // A Snackbar uzenet tipusa (siker vagy hiba).
  const navigate = useNavigate(); // Hook az oldalvaltas kezelesere.
  const { t } = useTranslation();

  const handleRegister = async () => {
    if (!fullName || !username || !email || !password || !confirmPassword) {
      setSnackbarMessage(t('allFieldRequired'));
      setSnackbarSeverity('error');
      setSnackbarOpen(true);
      return;
    }

    if (password !== confirmPassword) {
      // Ha a jelszo es a megerosites nem egyezik, hibauzenet megjelenitese.
      setSnackbarMessage(t('passwordsNotMatching'));
      setSnackbarSeverity('error');
      setSnackbarOpen(true);
      return;
    }

    const userData = { fullName, username, email, password }; // regisztracios adatok osszeallitasa.

    try {
      await registerUser(userData);
      // API hivas a regisztracios adatok elkuldesere.

      setSnackbarMessage(t('registrationSuccessful'));
      setSnackbarSeverity('success');
      setSnackbarOpen(true);
      // Sikeres regisztracio eseten siker uzenet megjelenitese.

      setTimeout(() => navigate('/login'), 2500); // Atiranyitas a bejelentkezesi oldalra nehany masodperc utan.
    } catch (error) {
      setSnackbarMessage(t('registrationUnSuccessful'));
      setSnackbarSeverity('error');
      setSnackbarOpen(true);
    }
  };

  const handleSnackbarClose = () => {
    setSnackbarOpen(false);
  };

  return (
    <Container maxWidth="sm">
      <Box
        sx={{
          marginTop: 8,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <Typography variant="h4" gutterBottom>
          {t('register')}
        </Typography>
        <Box component="form" sx={{ mt: 1 }}>
          <TextField
            margin="normal"
            required
            fullWidth
            id="fullName"
            label={t('fullName')}
            name="fullName"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />
          <TextField
            margin="normal"
            required
            fullWidth
            id="username"
            label={t('username')}
            name="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <TextField
            margin="normal"
            required
            fullWidth
            id="email"
            label={t('email')}
            name="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <TextField
            margin="normal"
            required
            fullWidth
            name="password"
            label={t('password')}
            type="password"
            id="password"
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <TextField
            margin="normal"
            required
            fullWidth
            name="confirmPassword"
            label={t('confirmPassword')}
            type="password"
            id="confirmPassword"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
          <Button type="button" fullWidth variant="contained" sx={{ mt: 3, mb: 2 }} onClick={handleRegister}>
            {t('register')}
          </Button>
        </Box>
      </Box>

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
    </Container>
  );
}

export default RegistrationPage;
