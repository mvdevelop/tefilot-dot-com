import { Copy, Music2, Radio } from 'lucide-react';
import { toast } from 'react-toastify';
import { site } from '../../data/site';

export function ContactSection() {
  const copyEmail = async () => { try { await navigator.clipboard.writeText(site.email); toast.success('E-mail copiado'); } catch { toast.error('Não foi possível copiar o e-mail.'); } };
  return <section id="contato" className="border-t border-white/10 px-5 py-24"><div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2"><div><p className="text-xs uppercase tracking-[0.3em] text-white/50">Contato</p><h2 className="mt-4 font-serif text-4xl text-white">Fale com a banda</h2><div className="mt-6 flex items-center gap-3 text-white/70"><span>{site.email}</span><button onClick={copyEmail} aria-label="Copiar e-mail" className="text-white/60 hover:text-white"><Copy size={17} /></button></div></div><div><p className="text-xs uppercase tracking-[0.3em] text-white/50">Siga a jornada</p><div className="mt-6 flex gap-4"><a href={site.links.instagram} aria-label="Instagram (placeholder)" className="text-white/60 hover:text-white"><Radio size={20} /></a><a href={site.links.youtube} aria-label="YouTube (placeholder)" className="text-white/60 hover:text-white"><Music2 size={20} /></a><a href={site.links.spotify} aria-label="Spotify (placeholder)" className="text-sm font-semibold text-white/60 hover:text-white">SPOTIFY</a></div><p className="mt-6 text-xs text-white/35">Acompanhe os próximos capítulos da jornada.</p></div></div></section>;
}
