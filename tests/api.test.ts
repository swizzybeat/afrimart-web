import { describe, it, expect, vi } from 'vitest';
import { apiRequest, API_BASE_URL } from '../lib/api';

global.fetch = vi.fn();

describe('apiRequest', () => {
  it('adds Authorization header for internal requests', async () => {
    localStorage.setItem('token', 'fake-token');

    (fetch as any).mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ success: true }),
    });

    await apiRequest('/test-endpoint');

    expect(fetch).toHaveBeenCalledWith(
      `${API_BASE_URL}/test-endpoint`,
      expect.objectContaining({
        headers: expect.objectContaining({
          Authorization: 'Bearer fake-token',
        }),
      })
    );
  });

  it('does NOT add Authorization header for external requests', async () => {
    localStorage.setItem('token', 'fake-token');

    (fetch as any).mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ success: true }),
    });

    const externalUrl = 'https://external-api.com/data';
    await apiRequest(externalUrl);

    expect(fetch).toHaveBeenCalledWith(
      externalUrl,
      expect.objectContaining({
        headers: expect.not.objectContaining({
          Authorization: 'Bearer fake-token',
        }),
      })
    );
  });
});
