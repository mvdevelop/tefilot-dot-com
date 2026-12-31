import { site } from '../../data/site';

export function Footer() {
  return <footer className="border-t border-white/10 px-5 py-10 text-center text-sm text-white/50"><p className="font-serif tracking-[0.2em] text-white">{site.nome} <span lang="he">{site.hebraico}</span></p><p className="mt-3">{site.tagline}</p><p className="mt-6">© {new Date().getFullYear()} TEFILOT. Todos os direitos reservados.</p></footer>;
}
