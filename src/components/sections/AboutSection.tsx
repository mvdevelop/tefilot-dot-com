import { Flame, Heart, Mountain } from 'lucide-react';
import { site } from '../../data/site';

const pillars = [
  { icon: Flame, label: 'Verdade', text: 'Canções nascidas do fogo e da travessia.' },
  { icon: Heart, label: 'Fé', text: 'Esperança acima do medo, sem atalhos.' },
  { icon: Mountain, label: 'Caminho', text: 'Um passo de cada vez pelo vale.' },
];

export function AboutSection() {
  return (
    <section id="sobre" className="border-t border-white/10 px-5 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-24">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[var(--gold)]">A proposta</p>
            <h2 className="mt-5 max-w-md font-serif text-4xl leading-tight text-white sm:text-6xl">Orações em meio ao fogo.</h2>
          </div>
          <div>
            <div className="max-w-2xl space-y-4 text-base leading-relaxed text-white/70"><p>TEFILOT significa “orações” em hebraico. Nossa música nasce do encontro entre o peso do metal moderno e a quietude de uma oração.</p><p>Escrevemos a partir das Escrituras para criar canções que acompanham a travessia: no palco, uma atmosfera de presença; na vida, fé para continuar.</p></div>
            <div className="mt-10 grid gap-px overflow-hidden border border-white/10 bg-white/10 sm:grid-cols-3">
              {pillars.map(({ icon: Icon, label, text }) => <article key={label} className="bg-[var(--surface)] p-5 sm:p-6"><Icon size={20} className="text-[var(--gold)]" /><h3 className="mt-6 text-sm font-semibold uppercase tracking-[.2em] text-white">{label}</h3><p className="mt-3 text-sm leading-relaxed text-white/50">{text}</p></article>)}
            </div>
            <blockquote className="mt-10 border-l-2 border-[var(--gold)] pl-5 font-serif text-2xl italic text-[var(--gold)]">“{site.frases[1]}”</blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
