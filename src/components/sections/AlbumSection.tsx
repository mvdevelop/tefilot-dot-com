import { FormEvent, useState } from 'react';
import { toast } from 'react-toastify';

const STORAGE_KEY = 'tefilot-newsletter';
export function AlbumSection() {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const normalizedEmail = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) { toast.error('Informe um e-mail válido.'); return; }
    try {
      const current = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]') as Array<{ name: string; email: string }>;
      if (!current.some((entry) => entry.email === normalizedEmail)) { current.push({ name: name.trim(), email: normalizedEmail }); localStorage.setItem(STORAGE_KEY, JSON.stringify(current)); }
      toast.success('Você será avisado sobre as novidades.'); setEmail(''); setName('');
    } catch { toast.error('Não foi possível salvar agora. Tente novamente.'); }
  };
  return <section id="album" className="relative overflow-hidden border-t border-white/10 px-5 py-28"><img src="/images/ep-cover.png" alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-20 contrast-110" /><div className="absolute inset-0 bg-black/80" /><div className="relative mx-auto max-w-7xl"><p className="text-xs uppercase tracking-[0.3em] text-white/50">Próximo capítulo</p><h2 className="mt-4 font-serif text-4xl text-white sm:text-5xl">O ÁLBUM ESTÁ A CAMINHO</h2><p className="mt-5 text-xl text-white/70">Kairos está chegando.</p><p className="mt-4 max-w-lg leading-relaxed text-white/55">Um novo capítulo está sendo preparado. Seja a primeira pessoa a ouvir quando chegar.</p><form onSubmit={submit} className="mt-9 grid max-w-xl gap-3 sm:grid-cols-[1fr_1fr_auto]"><label className="sr-only" htmlFor="newsletter-name">Nome (opcional)</label><input id="newsletter-name" value={name} onChange={(event) => setName(event.target.value)} placeholder="Seu nome (opcional)" className="border border-white/20 bg-black/50 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-white/70 focus:outline-none" /><label className="sr-only" htmlFor="newsletter-email">E-mail</label><input id="newsletter-email" required type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Seu e-mail" className="border border-white/20 bg-black/50 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-white/70 focus:outline-none" /><button type="submit" className="border border-white bg-white px-5 py-3 text-sm font-semibold uppercase tracking-widest text-black transition hover:bg-transparent hover:text-white">Quero ser avisado</button></form><p className="mt-4 text-xs text-white/35">TODO: conectar este formulário a uma API de newsletter.</p></div></section>;
}
