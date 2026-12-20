import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import GuestRoute from './routes/GuestRoute';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<GuestRoute />} >
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;