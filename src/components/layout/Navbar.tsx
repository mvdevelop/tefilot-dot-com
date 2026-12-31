import { Menu, Play } from 'lucide-react';
import { site } from '../../data/site';

export function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-black/70 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5" aria-label="Navegação principal">
        <a href="#inicio" className="font-serif text-lg tracking-[0.18em] text-[var(--bone)]">{site.nome} <span lang="he" className="text-sm text-white/60">{site.hebraico}</span></a>
        <div className="hidden items-center gap-6 text-sm text-white/65 md:flex">
          {['Início', 'EP', 'Faixas', 'Sobre', 'Contato'].map((label) => <a key={label} href={`#${label.toLowerCase()}`} className="transition hover:text-white">{label}</a>)}
          <a href="#ep" className="inline-flex items-center gap-2 border border-white/30 px-4 py-2 text-white transition hover:bg-white hover:text-black"><Play size={14} fill="currentColor" /> Ouvir agora</a>
        </div>
        <button className="text-white md:hidden" aria-label="Abrir menu"><Menu /></button>
      </nav>
    </header>
  );
}
