import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { toast } from 'react-toastify';
import { tracks, type Track } from '../data/tracks';

type PlayerContextValue = { currentTrack: Track; isPlaying: boolean; currentTime: number; duration: number; volume: number; isMuted: boolean; isLoading: boolean; playTrack: (index: number) => void; togglePlay: () => void; nextTrack: () => void; previousTrack: () => void; seek: (time: number) => void; setVolume: (value: number) => void; toggleMute: () => void };
const PlayerContext = createContext<PlayerContextValue | null>(null);

export function PlayerProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [index, setIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolumeState] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const currentTrack: Track = tracks[index] ?? tracks[0]!;

  useEffect(() => {
    const audio = new Audio(currentTrack.src);
    audioRef.current = audio;
    audio.volume = volume;
    audio.muted = isMuted;
    const time = () => setCurrentTime(audio.currentTime);
    const metadata = () => setDuration(audio.duration);
    const ended = () => { if (index < tracks.length - 1) { setIndex((value) => value + 1); setIsPlaying(true); } else setIsPlaying(false); };
    const error = () => { setIsLoading(false); setIsPlaying(false); toast.error('Áudio ainda não disponível para esta faixa.'); };
    const waiting = () => setIsLoading(true);
    const ready = () => setIsLoading(false);
    audio.addEventListener('timeupdate', time); audio.addEventListener('loadedmetadata', metadata); audio.addEventListener('ended', ended); audio.addEventListener('error', error); audio.addEventListener('waiting', waiting); audio.addEventListener('canplay', ready);
    if (isPlaying) audio.play().catch(error);
    return () => { audio.pause(); audio.removeEventListener('timeupdate', time); audio.removeEventListener('loadedmetadata', metadata); audio.removeEventListener('ended', ended); audio.removeEventListener('error', error); audio.removeEventListener('waiting', waiting); audio.removeEventListener('canplay', ready); };
  }, [currentTrack.src, index]);

  const playTrack = (nextIndex: number) => { setIndex(nextIndex); setCurrentTime(0); setDuration(0); setIsPlaying(true); };
  const togglePlay = () => { if (!audioRef.current) return; if (isPlaying) { audioRef.current.pause(); setIsPlaying(false); } else { setIsPlaying(true); audioRef.current.play().catch(() => setIsPlaying(false)); } };
  const nextTrack = () => playTrack(Math.min(index + 1, tracks.length - 1));
  const previousTrack = () => playTrack(Math.max(index - 1, 0));
  const seek = (time: number) => { if (audioRef.current) { audioRef.current.currentTime = time; setCurrentTime(time); } };
  const setVolume = (value: number) => { setVolumeState(value); if (audioRef.current) audioRef.current.volume = value; if (value > 0) setIsMuted(false); };
  const toggleMute = () => { setIsMuted((value) => { if (audioRef.current) audioRef.current.muted = !value; return !value; }); };

  return <PlayerContext.Provider value={{ currentTrack, isPlaying, currentTime, duration, volume, isMuted, isLoading, playTrack, togglePlay, nextTrack, previousTrack, seek, setVolume, toggleMute }}>{children}</PlayerContext.Provider>;
}
export function usePlayer() { const context = useContext(PlayerContext); if (!context) throw new Error('usePlayer deve ser usado dentro de PlayerProvider'); return context; }
