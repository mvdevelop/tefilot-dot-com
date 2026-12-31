import { tracks } from '../../data/tracks';

export function TracksPreview() {
  return <section id="faixas" className="border-t border-white/10 px-5 py-24"><div className="mx-auto max-w-7xl"><p className="text-xs uppercase tracking-[0.3em] text-white/50">As seis faixas</p><h2 className="mt-4 font-serif text-4xl text-white">Uma jornada pelo fogo</h2><div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{tracks.map((track) => <article key={track.id} className="border border-white/10 p-5 transition hover:border-white/35"><span className="text-sm text-white/40">{track.numero}</span><h3 className="mt-7 font-serif text-2xl text-white">{track.titulo}</h3><p className="mt-2 text-sm text-white/50">{track.referenciaBiblica}</p><p className="mt-5 text-sm leading-relaxed text-white/60">{track.tema}</p><p className="mt-5 text-xs font-semibold uppercase tracking-widest text-white/80">{track.trechoDestaque}</p></article>)}</div></div></section>;
}
