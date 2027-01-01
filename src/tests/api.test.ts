import { afterEach, describe, expect, it, vi } from 'vitest';
import { apiRequest } from '../services/api';

describe('apiRequest', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
  });

  it('requests the configured API and returns JSON', async () => {
    vi.stubEnv('VITE_API_BASE_URL', 'http://localhost:3001');
    const response = { ok: true, json: vi.fn().mockResolvedValue({ id: 'message-1' }) };
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(response));

    await expect(apiRequest('/messages', { method: 'POST' })).resolves.toEqual({ id: 'message-1' });
    expect(fetch).toHaveBeenCalledWith('http://localhost:3001/messages', expect.objectContaining({ method: 'POST', headers: { 'Content-Type': 'application/json' } }));
  });

  it('reports a useful error when the API is not configured', async () => {
    vi.stubEnv('VITE_API_BASE_URL', '');
    await expect(apiRequest('/users')).rejects.toThrow('Serviço de dados não configurado.');
  });

  it('rejects unsuccessful API responses', async () => {
    vi.stubEnv('VITE_API_BASE_URL', 'http://localhost:3001');
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, json: vi.fn() }));
    await expect(apiRequest('/users')).rejects.toThrow('Não foi possível concluir a solicitação.');
  });
});
