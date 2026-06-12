import { describe, it, expect, vi, beforeEach } from 'vitest';
import { apiRequest, API_BASE_URL } from '../lib/api';

global.fetch = vi.fn();

describe('apiRequest', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
  });

  it('should append Authorization header for internal requests when token exists', async () => {
    localStorage.setItem('token', 'test-token');
    (fetch as any).mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ success: true }),
    });

    await apiRequest('/test-endpoint');

    expect(fetch).toHaveBeenCalledWith(
      `${API_BASE_URL}/test-endpoint`,
      expect.objectContaining({
        headers: expect.objectContaining({
          'Authorization': 'Bearer test-token',
        }),
      })
    );
  });

  it('should NOT append Authorization header for external requests', async () => {
    localStorage.setItem('token', 'test-token');
    (fetch as any).mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ success: true }),
    });

    await apiRequest('https://external-api.com/data');

    expect(fetch).toHaveBeenCalledWith(
      'https://external-api.com/data',
      expect.objectContaining({
        headers: expect.not.objectContaining({
          'Authorization': 'Bearer test-token',
        }),
      })
    );
  });
});
