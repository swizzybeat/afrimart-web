import { describe, it, expect, vi, beforeEach } from 'vitest';
import { apiRequest, getCurrentUser, setUserSession } from './api';

// Mock fetch
global.fetch = vi.fn();

describe('api utility', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    if (typeof window !== 'undefined') {
      localStorage.clear();
      document.cookie = "";
    }
  });

  describe('apiRequest', () => {
    it('should include Authorization header when token is present', async () => {
      localStorage.setItem('token', 'test-token');
      (fetch as any).mockResolvedValueOnce({
        ok: true,
        json: async () => ({ success: true }),
      });

      await apiRequest('/test');

      expect(fetch).toHaveBeenCalledWith(expect.stringContaining('/test'), expect.objectContaining({
        headers: expect.objectContaining({
          'Authorization': 'Bearer test-token'
        })
      }));
    });

    it('should remove session and redirect on 401', async () => {
      // Mock window.location
      const originalLocation = window.location;
      delete (window as any).location;
      window.location = { href: '' } as any;

      localStorage.setItem('token', 'test-token');
      (fetch as any).mockResolvedValueOnce({
        status: 401,
        ok: false,
      });

      await apiRequest('/test');

      expect(localStorage.getItem('token')).toBeNull();
      expect(window.location.href).toBe('/auth/login');

      window.location = originalLocation;
    });
  });

  describe('Session Management', () => {
    it('should correctly set and get user session', () => {
      const user = { id: 1, role: 'BUYER', full_name: 'John Doe' };
      const token = 'jwt-token';

      setUserSession(token, user);

      expect(localStorage.getItem('token')).toBe(token);
      expect(JSON.parse(localStorage.getItem('user')!)).toEqual(user);
      expect(getCurrentUser()).toEqual(user);
      expect(document.cookie).toContain('role=BUYER');
    });
  });
});
