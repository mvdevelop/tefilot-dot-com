import { LogOut, ShoppingBag, UserRound } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { useAuth } from '../context/AuthContext';

export default function AccountPage() {
  const { user, logout } = useAuth(); const navigate = useNavigate();
  const exit = async () => { try { await logout(); toast.success('Sessão encerrada.'); navigate('/'); } catch (error) { toast.error(error instanceof Error ? error.message : 'Não foi possível sair.'); } };
  return <><Navbar /><main className="min-h-screen bg-[var(--bg)] px-5 pb-20 pt-32 text-[var(--bone)]"><div className="mx-auto max-w-4xl"><p className="text-xs uppercase tracking-[.3em] text-[var(--gold)]">Área do usuário</p><h1 className="mt-4 font-serif text-5xl">Sua conta</h1><div className="mt-10 grid gap-5 sm:grid-cols-2"><section className="border border-[var(--border)] bg-[var(--surface)] p-6"><UserRound className="text-[var(--gold)]" /><h2 className="mt-5 font-serif text-2xl">Perfil</h2><p className="mt-4 text-[var(--muted)]">{user?.name}</p><p className="mt-1 text-sm text-[var(--muted)]">{user?.email}</p><button onClick={exit} className="mt-8 inline-flex min-h-11 items-center gap-2 border border-[var(--border)] px-4 text-sm text-[var(--gold)] hover:bg-[var(--gold)] hover:text-[var(--bg)]"><LogOut size={16} /> Sair</button></section><section className="border border-[var(--border)] bg-[var(--surface)] p-6"><ShoppingBag className="text-[var(--gold)]" /><h2 className="mt-5 font-serif text-2xl">Pedidos</h2><p className="mt-4 text-[var(--muted)]">Seus pedidos aparecerão aqui quando o checkout estiver conectado.</p><button onClick={() => navigate('/store')} className="mt-8 min-h-11 border border-[var(--gold)] px-4 text-sm text-[var(--gold)] hover:bg-[var(--gold)] hover:text-[var(--bg)]">Ir para a Store</button></section></div></div></main><Footer /></>;
}
