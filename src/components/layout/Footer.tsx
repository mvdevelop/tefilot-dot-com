import { ArrowUpRight, Instagram, Mail, Music2, Youtube } from 'lucide-react';
import { site } from '../../data/site';

const footerLinks = [
  ['Início', '/#inicio'],
  ['O EP', '/#ep'],
  ['A banda', '/#sobre'],
  ['Store', '/store'],
  ['Contato', '/#contato'],
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#030303] px-5 py-12 text-white/55 sm:py-16">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 md:grid-cols-[1.3fr_.7fr_.8fr] md:gap-8">
          <div><a href="/#inicio" className="inline-flex items-center gap-3 font-serif text-2xl tracking-[0.16em] text-white"><img src="/img/icon.jpg" alt="" aria-hidden="true" className="h-10 w-10 rounded-full object-cover" />{site.nome}</a><p lang="he" className="mt-4 text-sm tracking-[0.3em] text-[var(--gold)]">{site.hebraico}</p><p className="mt-4 max-w-xs text-sm leading-relaxed">{site.tagline}</p></div>
          <div><p className="text-xs uppercase tracking-[0.3em] text-white/35">Explorar</p><nav className="mt-5 grid gap-3 text-sm">{footerLinks.map(([label, href]) => <a key={href} href={href} className="w-fit transition hover:text-[var(--gold)]">{label}</a>)}</nav></div>
          <div><p className="text-xs uppercase tracking-[0.3em] text-white/35">Conecte-se</p><a href={`mailto:${site.email}`} className="mt-5 inline-flex items-center gap-2 text-sm transition hover:text-[var(--gold)]"><Mail size={16} /> {site.email}</a><div className="mt-5 flex gap-4"><a href={site.links.instagram} aria-label="Instagram" className="hover:text-[var(--gold)]"><Instagram size={18} /></a><a href={site.links.youtube} aria-label="YouTube" className="hover:text-[var(--gold)]"><Youtube size={18} /></a><a href={site.links.spotify} aria-label="Spotify" className="hover:text-[var(--gold)]"><Music2 size={18} /></a></div></div>
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/35 sm:flex-row sm:items-center sm:justify-between"><p>© {new Date().getFullYear()} TEFILOT. Todos os direitos reservados.</p><a href="#contato" className="inline-flex items-center gap-1 hover:text-[var(--gold)]">Fale com a banda <ArrowUpRight size={13} /></a></div>
      </div>
    </footer>
  );
}
