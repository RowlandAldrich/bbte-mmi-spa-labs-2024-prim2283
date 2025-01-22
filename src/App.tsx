import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import TourList from './pages/TourList';
import TourDetails from './pages/TourDetails';
import TourForm from './pages/TourForm';
import Navbar from './components/Navbar';
import LoginPage from './pages/LoginPage';
import RegistrationPage from './pages/RegistrationPage';

const queryClient = new QueryClient();

function App() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Navbar onSearch={setSearchQuery} />
        <Routes>
          <Route path="/" element={<TourList searchQuery={searchQuery} />} />
          <Route path="/tours/:id" element={<TourDetails />} />
          <Route path="/tours/new" element={<TourForm />} />
          <Route path="/tours/:id/edit" element={<TourForm />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegistrationPage />} />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
