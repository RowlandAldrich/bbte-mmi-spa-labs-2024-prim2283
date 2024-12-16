import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import TourList from './pages/TourList';
import TourDetails from './pages/TourDetails';
import TourForm from './pages/TourForm';

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<TourList />} />
          <Route path="/tours/:id" element={<TourDetails />} />
          <Route path="/tours/new" element={<TourForm />} />
          <Route path="/tours/:id/edit" element={<TourForm />} />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
