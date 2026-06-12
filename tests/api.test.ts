import { describe, it, expect, vi, beforeEach } from 'vitest';
import { apiRequest, getCurrentUser, setUserSession } from '../lib/api';

describe('API Utilities', () => {
    beforeEach(() => {
        vi.clearAllMocks();
        localStorage.clear();
        document.cookie = '';
    });

    describe('getCurrentUser', () => {
        it('returns null if no user in localStorage', () => {
            expect(getCurrentUser()).toBeNull();
        });

        it('returns parsed user object if exists', () => {
            const user = { id: 1, full_name: 'Test User', role: 'BUYER' };
            localStorage.setItem('user', JSON.stringify(user));
            expect(getCurrentUser()).toEqual(user);
        });
    });

    describe('setUserSession', () => {
        it('sets token and user in localStorage', () => {
            const user = { id: 1, full_name: 'Test User', role: 'BUYER' };
            setUserSession('test-token', user);
            expect(localStorage.getItem('token')).toBe('test-token');
            expect(localStorage.getItem('user')).toBe(JSON.stringify(user));
        });
    });

    describe('apiRequest', () => {
        it('calls fetch with correct URL and default headers', async () => {
            (global.fetch as any).mockResolvedValue({
                ok: true,
                status: 200,
                json: async () => ({ success: true }),
            });

            await apiRequest('/test-endpoint');

            expect(global.fetch).toHaveBeenCalledWith(
                expect.stringContaining('/test-endpoint'),
                expect.objectContaining({
                    headers: expect.objectContaining({
                        'Content-Type': 'application/json',
                    }),
                })
            );
        });

        it('includes Authorization header if token exists', async () => {
            localStorage.setItem('token', 'test-token');
            (global.fetch as any).mockResolvedValue({
                ok: true,
                status: 200,
                json: async () => ({ success: true }),
            });

            await apiRequest('/test-endpoint');

            expect(global.fetch).toHaveBeenCalledWith(
                expect.anything(),
                expect.objectContaining({
                    headers: expect.objectContaining({
                        'Authorization': 'Bearer test-token',
                    }),
                })
            );
        });
    });
});
