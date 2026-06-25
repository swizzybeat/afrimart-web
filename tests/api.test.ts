import { describe, it, expect, vi, beforeEach } from 'vitest';
import { apiRequest, API_BASE_URL } from '@/lib/api';

describe('apiRequest', () => {
    beforeEach(() => {
        vi.clearAllMocks();
        window.localStorage.clear();
    });

    it('should include Authorization header if token exists', async () => {
        window.localStorage.setItem('token', 'fake-token');
        (global.fetch as any).mockResolvedValue({
            ok: true,
            status: 200,
            json: async () => ({ success: true }),
        });

        await apiRequest('/test');

        expect(global.fetch).toHaveBeenCalledWith(
            `${API_BASE_URL}/test`,
            expect.objectContaining({
                headers: expect.objectContaining({
                    'Authorization': 'Bearer fake-token'
                })
            })
        );
    });

    it('should NOT include Authorization header for external URLs', async () => {
        window.localStorage.setItem('token', 'fake-token');
        (global.fetch as any).mockResolvedValue({
            ok: true,
            status: 200,
            json: async () => ({}),
        });

        await apiRequest('https://external-api.com/data');

        expect(global.fetch).toHaveBeenCalledWith(
            'https://external-api.com/data',
            expect.objectContaining({
                headers: expect.not.objectContaining({
                    'Authorization': 'Bearer fake-token'
                })
            })
        );
    });

    it('should throw error on network failure', async () => {
        (global.fetch as any).mockRejectedValue(new Error('Network failure'));

        await expect(apiRequest('/fail')).rejects.toThrow('Network failure');
    });
});
