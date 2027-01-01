import { ArrowUpRight, Check, Copy, Instagram, Mail, Music2, Send, Youtube } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { toast } from 'react-toastify';
import { site } from '../../data/site';

const NEWSLETTER_KEY = 'tefilot-newsletter-email';

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      toast.success('E-mail copiado');
    } catch {
      toast.error('Não foi possível copiar o e-mail.');
    }
  };

  const submitNewsletter = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const normalizedEmail = email.trim().toLowerCase();
    if (!normalizedEmail) return;

    try {
      localStorage.setItem(NEWSLETTER_KEY, JSON.stringify({ name: name.trim(), email: normalizedEmail }));
    } catch {
      // The confirmation remains useful even when browser storage is unavailable.
    }
    setSubmitted(true);
    toast.success('Você entrou para a lista de novidades.');
  };

  return (
    <section id="contato" className="border-t border-white/10 bg-[var(--surface)] px-5 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_.95fr] lg:items-start lg:gap-20">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[var(--gold)]">Próximo capítulo</p>
            <h2 className="mt-5 max-w-xl font-serif text-4xl leading-tight text-white sm:text-6xl">O álbum está a caminho.</h2>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/60">Kairos está chegando. Um novo capítulo está sendo preparado. Seja a primeira pessoa a ouvir quando chegar.</p>

            <form onSubmit={submitNewsletter} className="mt-10 max-w-xl border border-white/10 bg-black/20 p-5 sm:p-7">
              {submitted ? (
                <div className="flex items-start gap-4 text-white" role="status">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[var(--gold)] text-[var(--bg)]"><Check size={18} /></span>
                  <div><h3 className="font-serif text-2xl">Estamos em contato.</h3><p className="mt-2 text-sm leading-relaxed text-white/55">Avisaremos quando Kairos estiver disponível.</p></div>
                </div>
              ) : (
                <>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="text-sm text-white/70">Nome <span className="text-white/35">(opcional)</span><input type="text" value={name} onChange={(event) => setName(event.target.value)} placeholder="Seu nome" className="mt-2 min-h-11 w-full border border-white/15 bg-black/25 px-3 text-white outline-none transition placeholder:text-white/25 focus:border-[var(--gold)]" /></label>
                    <label className="text-sm text-white/70">E-mail<input required type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="seu@email.com" className="mt-2 min-h-11 w-full border border-white/15 bg-black/25 px-3 text-white outline-none transition placeholder:text-white/25 focus:border-[var(--gold)]" /></label>
                  </div>
                  <button type="submit" className="mt-5 inline-flex min-h-11 items-center gap-2 bg-[var(--gold)] px-5 text-sm font-semibold uppercase tracking-widest text-[var(--bg)] transition hover:brightness-110"><Send size={16} /> Quero ser avisado</button>
                </>
              )}
            </form>
          </div>

          <aside className="border-t border-white/10 pt-8 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
            <p className="text-xs uppercase tracking-[0.3em] text-white/45">Contato</p>
            <h3 className="mt-4 font-serif text-3xl text-white">Fale com a banda</h3>
            <div className="mt-6 flex flex-wrap items-center gap-3 text-white/70"><Mail size={18} className="text-[var(--gold)]" /><a href={`mailto:${site.email}`} className="hover:text-[var(--gold)]">{site.email}</a><button onClick={copyEmail} aria-label="Copiar e-mail" className="text-white/45 hover:text-white"><Copy size={16} /></button></div>
            <div className="mt-12"><p className="text-xs uppercase tracking-[0.3em] text-white/45">Siga a jornada</p><div className="mt-5 flex flex-wrap gap-3"><a href={site.links.instagram} aria-label="Instagram" className="inline-flex min-h-11 items-center gap-2 border border-white/15 px-4 text-sm text-white/70 hover:border-[var(--gold)] hover:text-[var(--gold)]"><Instagram size={17} /> Instagram</a><a href={site.links.youtube} aria-label="YouTube" className="inline-flex min-h-11 items-center gap-2 border border-white/15 px-4 text-sm text-white/70 hover:border-[var(--gold)] hover:text-[var(--gold)]"><Youtube size={17} /> YouTube</a><a href={site.links.spotify} aria-label="Spotify" className="inline-flex min-h-11 items-center gap-2 border border-white/15 px-4 text-sm text-white/70 hover:border-[var(--gold)] hover:text-[var(--gold)]"><Music2 size={17} /> Spotify</a></div></div>
            <a href="#inicio" className="mt-12 inline-flex items-center gap-2 text-sm uppercase tracking-widest text-[var(--gold)] hover:text-white">Voltar ao início <ArrowUpRight size={16} /></a>
          </aside>
        </div>
      </div>
    </section>
  );
}
