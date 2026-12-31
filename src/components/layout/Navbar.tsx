import { CircleUserRound, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { site } from '../../data/site';

const links = [['Início', 'inicio'], ['EP', 'ep'], ['Sobre', 'sobre'], ['Store', 'store'], ['Contato', 'contato']];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const closeMenu = () => setIsOpen(false);
  useEffect(() => { document.body.style.overflow = isOpen ? 'hidden' : ''; return () => { document.body.style.overflow = ''; }; }, [isOpen]);
  return <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-black/70 backdrop-blur-md"><nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5" aria-label="Navegação principal"><a href="#inicio" onClick={closeMenu} className="inline-flex min-w-0 items-center gap-2 font-serif text-lg tracking-[0.18em] text-[var(--bone)]"><img src="/img/icon.jpg" alt="" aria-hidden="true" className="h-8 w-8 shrink-0 rounded-full object-cover" />{site.nome} <span lang="he" className="text-sm text-white/60">{site.hebraico}</span></a><div className="hidden items-center gap-6 text-sm text-white/65 md:flex">{links.map(([label, id]) => <a key={id} href={id === 'store' ? '/store' : `/#${id}`} className="transition hover:text-white">{label}</a>)}<a href="/login" aria-label="Abrir área do usuário" className="inline-flex items-center gap-2 border border-[var(--border)] px-4 py-2 text-[var(--gold)] transition hover:bg-[var(--gold)] hover:text-[var(--bg)]"><CircleUserRound size={18} /> <span>Conta</span></a></div><button onClick={() => setIsOpen((value) => !value)} className="text-white md:hidden" aria-label={isOpen ? 'Fechar menu' : 'Abrir menu'} aria-expanded={isOpen}>{isOpen ? <X /> : <Menu />}</button></nav>{isOpen && <div className="fixed inset-x-0 top-16 bottom-0 overflow-y-auto border-t border-[var(--border)] bg-black/95 px-6 py-8 backdrop-blur-md md:hidden">{links.map(([label, id]) => <a key={id} href={id === 'store' ? '/store' : `/#${id}`} onClick={closeMenu} className="block py-3 text-sm uppercase tracking-widest text-white/75">{label}</a>)}<a href="/login" onClick={closeMenu} className="mt-3 inline-flex items-center gap-2 border border-[var(--border)] px-4 py-3 text-sm uppercase tracking-widest text-[var(--gold)]"><CircleUserRound size={18} /> Conta</a></div>}</header>;
}
