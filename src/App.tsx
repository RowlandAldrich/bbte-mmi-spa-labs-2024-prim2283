import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import TourList from './pages/TourList';
import TourDetails from './pages/TourDetails';
import TourForm from './pages/TourForm';
import Navbar from './components/Navbar';
import LoginPage from './pages/LoginPage';
import RegistrationPage from './pages/RegistrationPage';
import PrivateRoute from './components/PrivateRoute';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';

const queryClient = new QueryClient();

function App() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <ThemeProvider>
          <BrowserRouter>
            <Navbar onSearch={setSearchQuery} />
            <Routes>
              <Route path="/" element={<TourList searchQuery={searchQuery} />} />
              <Route path="/tours/:id" element={<TourDetails />} />
              <Route
                path="/tours/new"
                element={
                  <PrivateRoute>
                    <TourForm />
                  </PrivateRoute>
                }
              />
              <Route
                path="/tours/:id/edit"
                element={
                  <PrivateRoute>
                    <TourForm />
                  </PrivateRoute>
                }
              />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegistrationPage />} />
            </Routes>
          </BrowserRouter>
        </ThemeProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
