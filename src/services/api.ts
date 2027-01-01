const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export async function apiRequest<T>(path: string, options?: RequestInit): Promise<T> {
  if (!API_BASE_URL) throw new Error('Serviço de dados não configurado.');
  const response = await fetch(`${API_BASE_URL}${path}`, { headers: { 'Content-Type': 'application/json', ...options?.headers }, ...options });
  if (!response.ok) throw new Error('Não foi possível concluir a solicitação.');
  return response.json() as Promise<T>;
}
