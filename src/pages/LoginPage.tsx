import React, { useState } from 'react';
import { Box, TextField, Button, Typography, Container } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/AuthContext';
import { loginUser } from '../api/authAPI';

function LoginPage() {
  const [username, setUsername] = useState(''); // allapot a felhasznalonev szamara.
  const [password, setPassword] = useState(''); // allapot a jelszo szamara.
  const [errorMessage, setErrorMessage] = useState(''); // allapot a hiba uzenet szamara.
  const navigate = useNavigate(); // navigacios hook inicializalasa.
  const { login } = useAuth(); // az autentikacios contextbol a bejelentkezo fuggveny lekerese.
  const { t } = useTranslation();

  const handleLogin = async () => {
    try {
      const { token } = await loginUser(username, password); // API hivas a bejelentkezeshez, amely visszaad egy JWT tokent.
      localStorage.setItem('token', token); // A JWT token elmentese a localStorage-ba.
      login(token);
      navigate('/'); // navigalas a fooldalra sikeres bejelentkezes utan.
    } catch (error) {
      setErrorMessage(t('invalidCredentials'));
      console.error('Login error:', error);
    }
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
          {t('login')}
        </Typography>
        {errorMessage && (
          <Typography variant="body1" color="error" sx={{ marginBottom: 2 }}>
            {errorMessage}
          </Typography>
        )}
        <Box component="form" sx={{ mt: 1 }}>
          <TextField
            margin="normal"
            required
            fullWidth
            id="username"
            label={t('username')}
            name="username"
            autoComplete="username"
            autoFocus
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <TextField
            margin="normal"
            required
            fullWidth
            name="password"
            label={t('password')}
            type="password"
            id="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <Button type="button" fullWidth variant="contained" sx={{ mt: 3, mb: 2 }} onClick={handleLogin}>
            {t('login')}
          </Button>
          <Typography variant="body2" align="center">
            {t('noAccount')}
            <Button onClick={() => navigate('/register')} sx={{ cursor: 'pointer' }}>
              {t('signUpHere')}
            </Button>
          </Typography>
        </Box>
      </Box>
    </Container>
  );
}

export default LoginPage;
