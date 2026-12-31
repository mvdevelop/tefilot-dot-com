import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { FixedPlayer } from './components/player/FixedPlayer';
import { PlayerProvider } from './context/PlayerContext';
import Home from './pages/Home';

function App() {
  return <PlayerProvider><Home /><FixedPlayer /><ToastContainer theme="dark" position="bottom-right" /></PlayerProvider>;
}

export default App;
