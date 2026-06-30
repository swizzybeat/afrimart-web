import { describe, it, expect, vi, beforeEach } from 'vitest';
import { apiRequest, API_BASE_URL } from '@/lib/api';

global.fetch = vi.fn();

describe('apiRequest', () => {
    beforeEach(() => {
        vi.clearAllMocks();
        localStorage.clear();
    });

    it('adds Authorization header for internal API calls when token exists', async () => {
        localStorage.setItem('token', 'fake-token');
        (fetch as any).mockResolvedValue({
            ok: true,
            status: 200,
            json: () => Promise.resolve({ success: true }),
        });

        await apiRequest('/products');

        expect(fetch).toHaveBeenCalledWith(
            `${API_BASE_URL}/products`,
            expect.objectContaining({
                headers: expect.objectContaining({
                    'Authorization': 'Bearer fake-token',
                }),
            })
        );
    });

    it('does NOT add Authorization header for external API calls', async () => {
        localStorage.setItem('token', 'fake-token');
        (fetch as any).mockResolvedValue({
            ok: true,
            status: 200,
            json: () => Promise.resolve({ success: true }),
        });

        await apiRequest('https://external-api.com/data');

        expect(fetch).toHaveBeenCalledWith(
            'https://external-api.com/data',
            expect.objectContaining({
                headers: expect.not.objectContaining({
                    'Authorization': 'Bearer fake-token',
                }),
            })
        );
    });
});
