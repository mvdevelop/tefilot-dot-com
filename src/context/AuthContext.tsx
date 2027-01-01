import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { apiRequest } from '../services/api';

type User = { id: string; name: string; email: string; password?: string };
type SessionUser = Omit<User, 'password'>;
type AuthValue = { user: SessionUser | null; isLoading: boolean; login: (email: string, password: string) => Promise<void>; signup: (name: string, email: string, password: string) => Promise<void>; logout: () => void };
const AuthContext = createContext<AuthValue | null>(null);
const SESSION_KEY = 'tefilot-auth-session';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<SessionUser | null>(() => { try { return JSON.parse(localStorage.getItem(SESSION_KEY) || 'null') as SessionUser | null; } catch { return null; } });
  const [isLoading, setIsLoading] = useState(false);
  useEffect(() => { try { if (user) localStorage.setItem(SESSION_KEY, JSON.stringify(user)); else localStorage.removeItem(SESSION_KEY); } catch { /* sessão continua em memória */ } }, [user]);
  const login = async (email: string, password: string) => { setIsLoading(true); try { const users = await apiRequest<User[]>(`/users?email=${encodeURIComponent(email)}`); const found = users[0]; if (!found || found.password !== password) throw new Error('E-mail ou senha inválidos.'); const { password: _password, ...safeUser } = found; setUser(safeUser); } finally { setIsLoading(false); } };
  const signup = async (name: string, email: string, password: string) => { setIsLoading(true); try { const existing = await apiRequest<User[]>(`/users?email=${encodeURIComponent(email)}`); if (existing.length) throw new Error('Este e-mail já está cadastrado.'); const created = await apiRequest<User>('/users', { method: 'POST', body: JSON.stringify({ name, email, password }) }); const { password: _password, ...safeUser } = created; setUser(safeUser); } finally { setIsLoading(false); } };
  return <AuthContext.Provider value={{ user, isLoading, login, signup, logout: () => setUser(null) }}>{children}</AuthContext.Provider>;
}
export function useAuth() { const context = useContext(AuthContext); if (!context) throw new Error('useAuth deve ser usado dentro de AuthProvider'); return context; }
