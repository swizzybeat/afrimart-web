import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { apiRequest, getCurrentUser, setUserSession, API_BASE_URL } from './api';

describe('API Client and Session Management Utilities', () => {
    beforeEach(() => {
        vi.stubGlobal('fetch', vi.fn());
        vi.stubGlobal('window', {
            location: { href: '' }
        });

        const store: Record<string, string> = {};
        vi.stubGlobal('localStorage', {
            getItem: (key: string) => store[key] || null,
            setItem: (key: string, value: string) => { store[key] = value; },
            removeItem: (key: string) => { delete store[key]; },
            clear: () => { for (const key in store) delete store[key]; }
        });

        vi.stubGlobal('document', {
            cookie: ''
        });
    });

    afterEach(() => {
        vi.restoreAllMocks();
    });

    it('should configure Authorization headers when token is stored', async () => {
        localStorage.setItem('token', 'fake-jwt-token');

        const mockResponse = {
            status: 200,
            ok: true,
            json: async () => ({ success: true }),
        };

        (global.fetch as any).mockResolvedValue(mockResponse);

        const response = await apiRequest('/test-endpoint');
        const data = await response.json();

        expect(global.fetch).toHaveBeenCalledWith(
            `${API_BASE_URL}/test-endpoint`,
            expect.objectContaining({
                headers: expect.objectContaining({
                    'Authorization': 'Bearer fake-jwt-token',
                    'Content-Type': 'application/json'
                })
            })
        );
        expect(data).toEqual({ success: true });
    });

    it('should store session details on setUserSession', () => {
        const user = { id: 1, role: 'BUYER', email: 'test@example.com' };
        setUserSession('new-token', user);

        expect(localStorage.getItem('token')).toBe('new-token');
        expect(getCurrentUser()).toEqual(user);
    });
});
