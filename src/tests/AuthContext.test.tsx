import { act, render, screen, waitFor } from '@testing-library/react';
import { useAuth, AuthProvider } from '../context/AuthContext';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const { getSession, onAuthStateChange, signInWithPassword, signUp, signOut, unsubscribe } = vi.hoisted(() => ({
  getSession: vi.fn(),
  onAuthStateChange: vi.fn(),
  signInWithPassword: vi.fn(),
  signUp: vi.fn(),
  signOut: vi.fn(),
  unsubscribe: vi.fn(),
}));

vi.mock('../supabaseClient', () => ({
  default: {
    auth: { getSession, onAuthStateChange, signInWithPassword, signUp, signOut },
  },
}));

function Consumer() {
  const { user, isLoading, login, signup, logout } = useAuth();
  return <div><span data-testid="loading">{String(isLoading)}</span><span data-testid="user">{user ? `${user.name}|${user.email}` : 'anonymous'}</span><button onClick={() => login('user@example.com', 'password123')}>login</button><button onClick={() => signup('Ana', 'ana@example.com', 'password123')}>signup</button><button onClick={() => logout()}>logout</button></div>;
}

const session = { user: { id: 'user-1', email: 'user@example.com', user_metadata: { name: 'User' } } };

describe('AuthProvider', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    getSession.mockResolvedValue({ data: { session: null } });
    onAuthStateChange.mockReturnValue({ data: { subscription: { unsubscribe } } });
    signInWithPassword.mockResolvedValue({ error: null });
    signUp.mockResolvedValue({ data: { session }, error: null });
    signOut.mockResolvedValue({ error: null });
  });

  it('restores the current Supabase session', async () => {
    getSession.mockResolvedValueOnce({ data: { session } });
    render(<AuthProvider><Consumer /></AuthProvider>);
    await waitFor(() => expect(screen.getByTestId('user')).toHaveTextContent('User|user@example.com'));
    expect(screen.getByTestId('loading')).toHaveTextContent('false');
  });

  it('delegates login and signup to Supabase', async () => {
    render(<AuthProvider><Consumer /></AuthProvider>);
    await waitFor(() => expect(screen.getByTestId('loading')).toHaveTextContent('false'));
    await act(async () => { screen.getByRole('button', { name: 'login' }).click(); });
    expect(signInWithPassword).toHaveBeenCalledWith({ email: 'user@example.com', password: 'password123' });
    await act(async () => { screen.getByRole('button', { name: 'signup' }).click(); });
    expect(signUp).toHaveBeenCalledWith({ email: 'ana@example.com', password: 'password123', options: { data: { name: 'Ana' } } });
  });

  it('reports confirmation required when signup returns no session', async () => {
    signUp.mockResolvedValueOnce({ data: { session: null }, error: null });
    render(<AuthProvider><Consumer /></AuthProvider>);
    await waitFor(() => expect(screen.getByTestId('loading')).toHaveTextContent('false'));
    await expect(act(async () => { screen.getByRole('button', { name: 'signup' }).click(); })).rejects.toThrow('Confirme seu e-mail');
  });

  it('unsubscribes from auth changes on unmount', () => {
    const { unmount } = render(<AuthProvider><Consumer /></AuthProvider>);
    unmount();
    expect(unsubscribe).toHaveBeenCalled();
  });
});
