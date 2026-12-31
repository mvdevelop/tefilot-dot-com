import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { FixedPlayer } from './components/player/FixedPlayer';
import { PlayerProvider } from './context/PlayerContext';
import Home from './pages/Home';
import TrackPage from './pages/TrackPage';
import StorePage from './pages/StorePage';

function App() {
  return <BrowserRouter><PlayerProvider><Routes><Route path="/" element={<Home />} /><Route path="/faixa/:slug" element={<TrackPage />} /><Route path="/store" element={<StorePage />} /><Route path="*" element={<TrackPage />} /></Routes><FixedPlayer /><ToastContainer theme="dark" position="bottom-right" /></PlayerProvider></BrowserRouter>;
}
export default App;
