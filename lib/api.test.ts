import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { apiRequest, setUserSession, API_BASE_URL } from './api';

describe('api.ts', () => {
    beforeEach(() => {
        vi.stubGlobal('localStorage', {
            getItem: vi.fn(),
            setItem: vi.fn(),
            removeItem: vi.fn(),
        });
        let cookies = '';
        vi.stubGlobal('document', {
            get cookie() { return cookies; },
            set cookie(val) { cookies += (cookies ? '; ' : '') + val; },
        });
        vi.stubGlobal('window', {
            location: { href: '' },
        });
        vi.stubGlobal('fetch', vi.fn());
    });

    afterEach(() => {
        vi.unstubAllGlobals();
    });

    describe('apiRequest', () => {
        it('should append Authorization header for internal requests', async () => {
            const mockToken = 'test-token';
            vi.mocked(localStorage.getItem).mockReturnValue(mockToken);

            const mockResponse = { ok: true, status: 200, json: async () => ({}) };
            vi.mocked(fetch).mockResolvedValue(mockResponse as any);

            await apiRequest('/test-endpoint');

            expect(fetch).toHaveBeenCalledWith(
                `${API_BASE_URL}/test-endpoint`,
                expect.objectContaining({
                    headers: expect.objectContaining({
                        'Authorization': `Bearer ${mockToken}`
                    })
                })
            );
        });

        it('should NOT append Authorization header for external requests', async () => {
            const mockToken = 'test-token';
            vi.mocked(localStorage.getItem).mockReturnValue(mockToken);

            const mockResponse = { ok: true, status: 200, json: async () => ({}) };
            vi.mocked(fetch).mockResolvedValue(mockResponse as any);

            await apiRequest('https://external-api.com/data');

            expect(fetch).toHaveBeenCalledWith(
                'https://external-api.com/data',
                expect.objectContaining({
                    headers: expect.not.objectContaining({
                        'Authorization': `Bearer ${mockToken}`
                    })
                })
            );
        });

        it('should handle 401 Unauthorized by clearing session', async () => {
            const mockResponse = { ok: false, status: 401 };
            vi.mocked(fetch).mockResolvedValue(mockResponse as any);

            await apiRequest('/protected');

            expect(localStorage.removeItem).toHaveBeenCalledWith('token');
            expect(localStorage.removeItem).toHaveBeenCalledWith('user');
        });
    });

    describe('setUserSession', () => {
        it('should store token and user in localStorage and cookies', () => {
            const token = 'new-token';
            const user = { role: 'VENDOR' };

            setUserSession(token, user);

            expect(localStorage.setItem).toHaveBeenCalledWith('token', token);
            expect(localStorage.setItem).toHaveBeenCalledWith('user', JSON.stringify(user));
            expect(document.cookie).toContain('role=VENDOR');
            expect(document.cookie).toContain('token=new-token');
        });
    });
});
