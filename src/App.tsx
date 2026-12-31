import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { FixedPlayer } from './components/player/FixedPlayer';
import { PlayerProvider } from './context/PlayerContext';
import Home from './pages/Home';
import TrackPage from './pages/TrackPage';
import StorePage from './pages/StorePage';
import AuthPage from './pages/AuthPage';
import { AuthProvider } from './context/AuthContext';
import { ProtectedRoute } from './components/auth/ProtectedRoute';
import AccountPage from './pages/AccountPage';

function App() {
  return <BrowserRouter><AuthProvider><PlayerProvider><Routes><Route path="/" element={<Home />} /><Route path="/faixa/:slug" element={<TrackPage />} /><Route path="/store" element={<StorePage />} /><Route path="/login" element={<AuthPage mode="login" />} /><Route path="/signup" element={<AuthPage mode="signup" />} /><Route path="/conta" element={<ProtectedRoute><AccountPage /></ProtectedRoute>} /><Route path="*" element={<TrackPage />} /></Routes><FixedPlayer /><ToastContainer theme="dark" position="bottom-right" /></PlayerProvider></AuthProvider></BrowserRouter>;
}
export default App;
