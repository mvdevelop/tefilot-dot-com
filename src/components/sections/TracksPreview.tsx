import { ChevronLeft, ChevronRight, Play } from 'lucide-react';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import type { Swiper as SwiperInstance } from 'swiper';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { tracks } from '../../data/tracks';
import { usePlayer } from '../../context/PlayerContext';

export function TracksPreview() {
  const { currentTrack, isPlaying, playTrack } = usePlayer();
  const swiperRef = useRef<SwiperInstance | null>(null);
  return <section id="faixas" className="border-t border-[var(--border)] px-5 py-24"><div className="mx-auto max-w-7xl"><div className="flex items-end justify-between gap-4"><div><p className="text-xs uppercase tracking-[0.3em] text-[var(--muted)]">As seis faixas</p><h2 className="mt-4 font-serif text-4xl text-[var(--bone)]">Uma jornada pelo fogo</h2></div><div className="hidden gap-2 sm:flex"><button onClick={() => swiperRef.current?.slidePrev()} aria-label="Faixa anterior" className="grid h-10 w-10 place-items-center border border-[var(--border)] text-[var(--gold)] transition hover:bg-[var(--gold)] hover:text-[var(--bg)]"><ChevronLeft size={18} /></button><button onClick={() => swiperRef.current?.slideNext()} aria-label="Próxima faixa" className="grid h-10 w-10 place-items-center border border-[var(--border)] text-[var(--gold)] transition hover:bg-[var(--gold)] hover:text-[var(--bg)]"><ChevronRight size={18} /></button></div></div><Swiper onSwiper={(instance) => { swiperRef.current = instance; }} modules={[Navigation, Pagination]} spaceBetween={16} slidesPerView={1.15} pagination={{ clickable: true }} breakpoints={{ 640: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }} className="mt-10 !overflow-visible pb-12 [&_.swiper-pagination-bullet]:bg-[var(--gold-dark)] [&_.swiper-pagination-bullet-active]:bg-[var(--gold)]">{tracks.map((track, trackIndex) => { const active = currentTrack.id === track.id; return <SwiperSlide key={track.id}><article className={`h-full min-h-[285px] border p-5 transition ${active ? 'border-[var(--gold)] bg-[var(--surface-2)]' : 'border-[var(--border)] bg-[var(--surface)] hover:border-[var(--gold-dark)]'}`}><div className="flex items-start justify-between"><span className="text-sm text-[var(--gold)]">{track.numero}</span><button onClick={() => playTrack(trackIndex)} aria-label={`${isPlaying && active ? 'Pausar' : 'Reproduzir'} ${track.titulo}`} className="grid h-9 w-9 place-items-center rounded-full border border-[var(--border)] text-[var(--gold)] transition hover:bg-[var(--gold)] hover:text-[var(--bg)]"><Play size={15} fill={isPlaying && active ? 'currentColor' : 'none'} /></button></div><Link to={`/faixa/${track.slug}`} className="mt-8 block font-serif text-2xl text-[var(--bone)] hover:text-[var(--gold)]">{track.titulo}</Link><p className="mt-2 text-sm text-[var(--muted)]">{track.referenciaBiblica}</p><p className="mt-5 text-sm leading-relaxed text-[var(--muted)]">{track.tema}</p><p className="mt-5 text-xs font-semibold uppercase tracking-widest text-[var(--gold)]">{track.trechoDestaque}</p></article></SwiperSlide>; })}</Swiper></div></section>;
}
