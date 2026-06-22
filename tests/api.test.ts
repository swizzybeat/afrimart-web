import { describe, it, expect, vi } from 'vitest';
import { apiRequest, API_BASE_URL } from '@/lib/api';

global.fetch = vi.fn();

describe('apiRequest', () => {
  it('should call fetch with correct URL and headers', async () => {
    const mockToken = 'test-token';
    localStorage.setItem('token', mockToken);

    (fetch as any).mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({ success: true }),
    });

    await apiRequest('/test-endpoint', { method: 'POST' });

    expect(fetch).toHaveBeenCalledWith(`${API_BASE_URL}/test-endpoint`, expect.objectContaining({
      method: 'POST',
      headers: expect.objectContaining({
        'Authorization': `Bearer ${mockToken}`,
        'Content-Type': 'application/json',
      }),
    }));
  });

  it('should handle 401 Unauthorized by clearing session', async () => {
    (fetch as any).mockResolvedValue({
      ok: false,
      status: 401,
    });

    await apiRequest('/protected');

    expect(localStorage.getItem('token')).toBeNull();
  });
});
