import { describe, it, expect, vi, beforeEach } from 'vitest';
import { apiRequest, API_BASE_URL } from '@/lib/api';

global.fetch = vi.fn();

describe('apiRequest', () => {
    beforeEach(() => {
        vi.clearAllMocks();
        localStorage.clear();
    });

    it('should include Authorization header if token exists', async () => {
        localStorage.setItem('token', 'fake-token');
        (fetch as any).mockResolvedValue({
            ok: true,
            status: 200,
            json: async () => ({ success: true }),
        });

        await apiRequest('/test');

        expect(fetch).toHaveBeenCalledWith(`${API_BASE_URL}/test`, expect.objectContaining({
            headers: expect.objectContaining({
                'Authorization': 'Bearer fake-token'
            })
        }));
    });

    it('should remove token and redirect on 401', async () => {
        localStorage.setItem('token', 'expired-token');
        (fetch as any).mockResolvedValue({
            ok: false,
            status: 401,
        });

        // Mock window.location
        const originalLocation = window.location;
        delete (window as any).location;
        (window as any).location = { href: '' };

        await apiRequest('/test');

        expect(localStorage.getItem('token')).toBeNull();
        expect(window.location.href).toBe('/auth/login');

        window.location = originalLocation;
    });
});
