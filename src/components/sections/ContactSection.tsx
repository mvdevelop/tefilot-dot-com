import { ArrowUpRight, Check, Mail, Music2, Radio } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { toast } from 'react-toastify';
import { site } from '../../data/site';
import { apiRequest } from '../../services/api';

const subjects = ['Ideia ou parceria', 'Colaboração / Conteúdo', 'Dúvida sobre itens', 'Mensagem para o projeto'];

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState(subjects[0]);
  const [message, setMessage] = useState('');
  const [isSending, setIsSending] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      toast.success('E-mail copiado');
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      toast.error('Não foi possível copiar o e-mail.');
    }
  };

  const submitContact = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSending(true);
    try {
      await apiRequest('/messages', { method: 'POST', body: JSON.stringify({ name: name.trim(), email: email.trim().toLowerCase(), subject, message: message.trim(), createdAt: new Date().toISOString() }) });
      setSent(true);
      toast.success('Mensagem enviada com sucesso.');
    } catch {
      toast.error('Não foi possível enviar agora. Tente novamente ou use o e-mail direto.');
    } finally {
      setIsSending(false);
    }
  };

  return <section id="contato" className="border-t border-white/10 bg-[var(--surface)] px-5 py-20 sm:py-28"><div className="mx-auto max-w-7xl"><div className="grid gap-12 lg:grid-cols-2 lg:gap-20"><div><p className="text-xs uppercase tracking-[0.3em] text-[var(--gold)]">Entre em contato</p><h2 className="mt-5 max-w-xl font-serif text-4xl leading-tight text-white sm:text-6xl">Vamos conversar.</h2><p className="mt-5 max-w-lg text-lg leading-relaxed text-white/60">Quer acompanhar o projeto, trocar uma ideia ou participar dos próximos passos? Escreva para a TEFILOT.</p><div className="mt-8 border border-white/10 bg-black/20 p-5 sm:p-6"><p className="text-xs uppercase tracking-[0.25em] text-white/40">E-mail direto</p><div className="mt-4 flex flex-wrap items-center gap-3 text-white/75"><Mail size={18} className="text-[var(--gold)]" /><a href={`mailto:${site.email}`} className="hover:text-[var(--gold)]">{site.email}</a><button type="button" onClick={copyEmail} className="border border-white/15 px-3 py-2 text-xs uppercase tracking-widest text-white/50 hover:border-[var(--gold)] hover:text-[var(--gold)]">{copied ? 'Copiado!' : 'Copiar'}</button></div></div><div className="mt-8 grid gap-3 sm:grid-cols-2"><div className="border-l-2 border-[var(--gold)] pl-4"><p className="text-sm font-semibold uppercase tracking-widest text-white">Booking & Shows</p><p className="mt-2 text-sm text-white/50">Convites, eventos e apresentações.</p></div><div className="border-l-2 border-[var(--gold)] pl-4"><p className="text-sm font-semibold uppercase tracking-widest text-white">Imprensa / Ministério</p><p className="mt-2 text-sm text-white/50">Entrevistas, pautas e conexões.</p></div></div><div className="mt-10 flex flex-wrap gap-5 text-sm text-white/55"><a href={site.links.instagram} className="inline-flex items-center gap-2 hover:text-[var(--gold)]"><Radio size={16} /> Instagram <ArrowUpRight size={13} /></a><a href={site.links.youtube} className="inline-flex items-center gap-2 hover:text-[var(--gold)]"><Radio size={16} /> YouTube <ArrowUpRight size={13} /></a><a href={site.links.spotify} className="inline-flex items-center gap-2 hover:text-[var(--gold)]"><Music2 size={16} /> Spotify <ArrowUpRight size={13} /></a></div></div><div className="border border-white/10 bg-black/20 p-5 sm:p-8"><p className="text-xs uppercase tracking-[0.3em] text-white/45">Mensagem</p>{sent ? <div className="flex min-h-[350px] flex-col items-center justify-center text-center"><span className="grid h-12 w-12 place-items-center rounded-full bg-[var(--gold)] text-[var(--bg)]"><Check size={22} /></span><h3 className="mt-6 font-serif text-3xl text-white">Recebemos sua mensagem.</h3><p className="mt-3 max-w-sm text-sm leading-relaxed text-white/55">Obrigado por escrever. Em breve, a banda retorna o contato.</p><button type="button" onClick={() => setSent(false)} className="mt-7 text-xs uppercase tracking-widest text-[var(--gold)] hover:text-white">Enviar outra mensagem</button></div> : <form onSubmit={submitContact} className="mt-6 space-y-4"><div className="grid gap-4 sm:grid-cols-2"><label className="text-sm text-white/70">Nome<input required value={name} onChange={(event) => setName(event.target.value)} className="mt-2 min-h-11 w-full border border-white/15 bg-black/25 px-3 text-white outline-none focus:border-[var(--gold)]" /></label><label className="text-sm text-white/70">E-mail<input required type="email" value={email} onChange={(event) => setEmail(event.target.value)} className="mt-2 min-h-11 w-full border border-white/15 bg-black/25 px-3 text-white outline-none focus:border-[var(--gold)]" /></label></div><label className="block text-sm text-white/70">Assunto<select value={subject} onChange={(event) => setSubject(event.target.value)} className="mt-2 min-h-11 w-full border border-white/15 bg-black/25 px-3 text-white outline-none focus:border-[var(--gold)]">{subjects.map((item) => <option key={item} value={item} className="bg-black">{item}</option>)}</select></label><label className="block text-sm text-white/70">Mensagem<textarea required minLength={10} value={message} onChange={(event) => setMessage(event.target.value)} rows={6} className="mt-2 w-full resize-y border border-white/15 bg-black/25 px-3 py-3 text-white outline-none focus:border-[var(--gold)]" /></label><button type="submit" disabled={isSending} className="min-h-11 bg-[var(--gold)] px-5 text-sm font-semibold uppercase tracking-widest text-[var(--bg)] transition hover:brightness-110 disabled:cursor-wait disabled:opacity-60">{isSending ? 'Enviando...' : 'Enviar mensagem'}</button></form>}</div></div></div></section>;
}
