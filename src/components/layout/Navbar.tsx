import { CircleUserRound, Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { site } from '../../data/site';

const links = [['Início', 'inicio'], ['EP', 'ep'], ['Sobre', 'sobre'], ['Store', 'store'], ['Contato', 'contato']];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const closeMenu = () => { setIsOpen(false); menuButtonRef.current?.focus(); };

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    if (isOpen) firstLinkRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === 'Escape') closeMenu(); };
    if (isOpen) window.addEventListener('keydown', onKeyDown);
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKeyDown); };
  }, [isOpen]);

  return <header className="fixed inset-x-0 top-0 z-[60] border-b border-[var(--border)] bg-[#050505]/95 backdrop-blur-md"><nav className="site-container flex h-16 items-center justify-between gap-4" aria-label="Navegação principal"><a href="/#inicio" onClick={() => setIsOpen(false)} className="inline-flex min-w-0 items-center gap-2 font-serif text-lg tracking-[0.14em] text-[var(--bone)]"><img src="/img/icon.jpg" alt="" aria-hidden="true" className="h-8 w-8 shrink-0 rounded-full object-cover" /><span className="truncate">{site.nome}</span><span lang="he" className="hidden text-sm text-[var(--gold)] sm:inline">{site.hebraico}</span></a><div className="hidden items-center gap-6 text-sm text-[var(--muted)] md:flex">{links.map(([label, id]) => <a key={id} href={id === 'store' ? '/store' : `/#${id}`} className="transition hover:text-[var(--gold)]">{label}</a>)}<a href="/login" aria-label="Abrir área do usuário" className="inline-flex min-h-11 items-center gap-2 border border-[var(--border)] px-4 text-[var(--gold)] transition hover:bg-[var(--gold)] hover:text-[var(--bg)]"><CircleUserRound size={18} /> Conta</a></div><button ref={menuButtonRef} type="button" onClick={() => setIsOpen((value) => !value)} className="grid min-h-11 min-w-11 place-items-center border border-[var(--border)] text-[var(--gold)] md:hidden" aria-label={isOpen ? 'Fechar menu' : 'Abrir menu'} aria-expanded={isOpen} aria-controls="mobile-navigation">{isOpen ? <X size={22} /> : <Menu size={22} />}</button></nav>{isOpen && <div id="mobile-navigation" className="absolute inset-x-0 top-16 border-t border-[var(--border)] bg-[#050505] shadow-2xl md:hidden"><div className="site-container max-h-[calc(100svh-4rem)] overflow-y-auto py-3 pb-8"><div className="flex flex-col">{links.map(([label, id], index) => <a ref={index === 0 ? firstLinkRef : undefined} key={id} href={id === 'store' ? '/store' : `/#${id}`} onClick={closeMenu} className="flex min-h-14 items-center border-b border-white/10 px-2 text-base uppercase tracking-[0.15em] text-[var(--bone)] transition hover:bg-[var(--surface-2)] hover:text-[var(--gold)]">{label}</a>)}<a href="/login" onClick={closeMenu} className="mt-4 inline-flex min-h-12 items-center gap-3 border border-[var(--border)] px-4 text-sm uppercase tracking-widest text-[var(--gold)]"><CircleUserRound size={18} /> Conta</a></div><div className="mt-7 border-t border-white/10 pt-5 text-sm text-[var(--muted)]"><p lang="he" className="text-[var(--gold)]">תפילות · ORAÇÕES</p><p className="mt-2">Siga a jornada da banda</p><div className="mt-3 flex gap-5"><a href="#" aria-label="Instagram" className="hover:text-[var(--gold)]">Instagram</a><a href="#" aria-label="YouTube" className="hover:text-[var(--gold)]">YouTube</a><a href="#" aria-label="Spotify" className="hover:text-[var(--gold)]">Spotify</a></div></div></div></div>}</header>;
}
