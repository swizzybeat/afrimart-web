import { describe, it, expect, vi, beforeEach } from 'vitest';
import { apiRequest, setUserSession, getCurrentUser } from '@/lib/api';

// Mock global fetch
const fetchMock = vi.fn();
global.fetch = fetchMock;

describe('api utility', () => {
  beforeEach(() => {
    fetchMock.mockReset();
    localStorage.clear();
    // Clear cookies
    document.cookie.split(";").forEach((c) => {
        document.cookie = c.replace(/^ +/, "").replace(/=.*/, "=;expires=" + new Date().toUTCString() + ";path=/");
    });
  });

  it('adds authorization header when token exists', async () => {
    localStorage.setItem('token', 'test-token');
    fetchMock.mockResolvedValue({ ok: true });

    await apiRequest('/test');

    expect(fetchMock).toHaveBeenCalledWith(
      expect.stringContaining('/test'),
      expect.objectContaining({
        headers: expect.objectContaining({
          'Authorization': 'Bearer test-token'
        })
      })
    );
  });

  it('does NOT add authorization header for external URLs', async () => {
    localStorage.setItem('token', 'test-token');
    fetchMock.mockResolvedValue({ ok: true });

    await apiRequest('https://external-api.com/data');

    expect(fetchMock).toHaveBeenCalledWith(
      'https://external-api.com/data',
      expect.objectContaining({
        headers: expect.not.objectContaining({
          'Authorization': 'Bearer test-token'
        })
      })
    );
  });

  it('setUserSession sets token and user in localStorage and cookies', () => {
    const user = { id: 1, role: 'VENDOR' };
    setUserSession('new-token', user);

    expect(localStorage.getItem('token')).toBe('new-token');
    expect(localStorage.getItem('user')).toBe(JSON.stringify(user));
    expect(document.cookie).toContain('role=VENDOR');
    expect(document.cookie).toContain('token=new-token');
  });

  it('getCurrentUser returns parsed user from localStorage', () => {
    const user = { id: 1, full_name: 'John Doe' };
    localStorage.setItem('user', JSON.stringify(user));

    expect(getCurrentUser()).toEqual(user);
  });
});
