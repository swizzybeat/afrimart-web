import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { apiRequest, getCurrentUser, setUserSession, API_BASE_URL } from './api';

describe('API helper utilities', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn().mockImplementation(() =>
      Promise.resolve({
        ok: true,
        status: 200,
        json: () => Promise.resolve({ data: 'success' }),
      })
    ));

    // Simple localStorage mock
    const store: Record<string, string> = {};
    vi.stubGlobal('window', {
      location: { href: '' },
    });
    vi.stubGlobal('localStorage', {
      getItem: (key: string) => store[key] || null,
      setItem: (key: string, value: string) => { store[key] = value; },
      removeItem: (key: string) => { delete store[key]; },
    });
    vi.stubGlobal('document', {
      cookie: '',
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe('getCurrentUser', () => {
    it('returns null if no user is present in localStorage', () => {
      expect(getCurrentUser()).toBeNull();
    });

    it('returns parsed user object if present in localStorage', () => {
      const mockUser = { id: 1, role: 'BUYER', fullName: 'Alice' };
      localStorage.setItem('user', JSON.stringify(mockUser));
      expect(getCurrentUser()).toEqual(mockUser);
    });

    it('returns null if JSON is invalid', () => {
      localStorage.setItem('user', 'invalid-json');
      expect(getCurrentUser()).toBeNull();
    });
  });

  describe('setUserSession', () => {
    it('sets token and user in localStorage', () => {
      const mockUser = { id: 1, role: 'BUYER', fullName: 'Alice' };
      setUserSession('test-token', mockUser);
      expect(localStorage.getItem('token')).toBe('test-token');
      expect(JSON.parse(localStorage.getItem('user') || '{}')).toEqual(mockUser);
    });
  });

  describe('apiRequest', () => {
    it('sends default JSON headers and correctly maps to base API URL', async () => {
      await apiRequest('/test-route');
      expect(global.fetch).toHaveBeenCalledWith(`${API_BASE_URL}/test-route`, expect.objectContaining({
        headers: expect.objectContaining({
          'Content-Type': 'application/json',
        })
      }));
    });

    it('adds Authorization header if token is in localStorage', async () => {
      localStorage.setItem('token', 'super-secret-token');
      await apiRequest('/test-route');
      expect(global.fetch).toHaveBeenCalledWith(`${API_BASE_URL}/test-route`, expect.objectContaining({
        headers: expect.objectContaining({
          'Content-Type': 'application/json',
          'Authorization': 'Bearer super-secret-token'
        })
      }));
    });
  });
});
