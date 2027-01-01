import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ContactSection } from '../components/sections/ContactSection';

const { apiRequest } = vi.hoisted(() => ({ apiRequest: vi.fn() }));
vi.mock('../services/api', () => ({ apiRequest }));
vi.mock('react-toastify', () => ({ toast: { success: vi.fn(), error: vi.fn() } }));

describe('ContactSection', () => {
  beforeEach(() => apiRequest.mockReset());

  it('submits a valid contact message to the local API', async () => {
    apiRequest.mockResolvedValueOnce({ id: 'message-1' });
    render(<ContactSection />);
    fireEvent.change(screen.getByLabelText('Nome'), { target: { value: 'Marcos' } });
    fireEvent.change(screen.getByLabelText('E-mail'), { target: { value: 'marcos@example.com' } });
    fireEvent.change(screen.getByLabelText('Mensagem'), { target: { value: 'Quero acompanhar o projeto.' } });
    fireEvent.submit(screen.getByRole('button', { name: 'Enviar mensagem' }).closest('form')!);

    await waitFor(() => expect(apiRequest).toHaveBeenCalledWith('/messages', expect.objectContaining({ method: 'POST', body: expect.stringContaining('marcos@example.com') })));
    expect(await screen.findByText('Recebemos sua mensagem.')).toBeInTheDocument();
  });

  it('shows an error and keeps the form available when the API fails', async () => {
    apiRequest.mockRejectedValueOnce(new Error('offline'));
    render(<ContactSection />);
    fireEvent.change(screen.getByLabelText('Nome'), { target: { value: 'Marcos' } });
    fireEvent.change(screen.getByLabelText('E-mail'), { target: { value: 'marcos@example.com' } });
    fireEvent.change(screen.getByLabelText('Mensagem'), { target: { value: 'Mensagem de teste.' } });
    fireEvent.submit(screen.getByRole('button', { name: 'Enviar mensagem' }).closest('form')!);

    await waitFor(() => expect(screen.getByRole('button', { name: 'Enviar mensagem' })).toBeInTheDocument());
    expect(screen.queryByText('Recebemos sua mensagem.')).not.toBeInTheDocument();
  });
});
