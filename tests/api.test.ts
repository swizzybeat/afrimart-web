import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { apiRequest, setUserSession } from '../lib/api';

// Simple polyfill / mock for browser globals to test api utilities in node environment
const mockLocalStorage: Record<string, string> = {};
const mockCookies: Record<string, string> = {};

if (typeof global.window === 'undefined') {
    global.window = {} as any;
}

global.localStorage = {
    getItem: vi.fn((key: string) => mockLocalStorage[key] || null),
    setItem: vi.fn((key: string, value: string) => {
        mockLocalStorage[key] = value;
    }),
    removeItem: vi.fn((key: string) => {
        delete mockLocalStorage[key];
    }),
    clear: vi.fn(() => {
        for (const key in mockLocalStorage) {
            delete mockLocalStorage[key];
        }
    }),
    length: 0,
    key: vi.fn(() => null),
};

global.document = {
    cookie: '',
} as any;

Object.defineProperty(global.document, 'cookie', {
    get() {
        return Object.entries(mockCookies)
            .map(([k, v]) => `${k}=${v}`)
            .join('; ');
    },
    set(val: string) {
        const parts = val.split(';');
        const [k, v] = parts[0].split('=');
        if (v === undefined || v === '') {
            delete mockCookies[k.trim()];
        } else {
            mockCookies[k.trim()] = v.trim();
        }
    },
    configurable: true,
});

// Mock fetch
const mockFetch = vi.fn();
global.fetch = mockFetch;

describe('api.ts - setUserSession', () => {
    beforeEach(() => {
        vi.clearAllMocks();
        for (const key in mockLocalStorage) delete mockLocalStorage[key];
        for (const key in mockCookies) delete mockCookies[key];
    });

    it('sets token and user in localStorage and cookies', () => {
        const mockUser = { id: 1, role: 'VENDOR' };
        const mockToken = 'test-token-123';

        setUserSession(mockToken, mockUser);

        expect(global.localStorage.setItem).toHaveBeenCalledWith('token', mockToken);
        expect(global.localStorage.setItem).toHaveBeenCalledWith('user', JSON.stringify(mockUser));

        expect(mockCookies['role']).toBe('VENDOR');
        expect(mockCookies['token']).toBe('test-token-123');
    });
});

describe('api.ts - apiRequest', () => {
    beforeEach(() => {
        vi.clearAllMocks();
        for (const key in mockLocalStorage) delete mockLocalStorage[key];
        for (const key in mockCookies) delete mockCookies[key];
        mockFetch.mockReset();
    });

    it('makes a fetch request with correct endpoint and headers', async () => {
        mockFetch.mockResolvedValue({
            ok: true,
            status: 200,
            json: async () => ({ success: true }),
        });

        mockLocalStorage['token'] = 'bearer-token';

        const response = await apiRequest('/test-route', { method: 'GET' });
        expect(mockFetch).toHaveBeenCalledWith(
            expect.stringContaining('/test-route'),
            expect.objectContaining({
                method: 'GET',
                headers: expect.objectContaining({
                    'Content-Type': 'application/json',
                    'Authorization': 'Bearer bearer-token',
                }),
            })
        );
        expect(response.ok).toBe(true);
    });

    it('clears session on 401 error', async () => {
        mockFetch.mockResolvedValue({
            ok: false,
            status: 401,
            json: async () => ({ detail: 'Unauthorized' }),
        });

        mockLocalStorage['token'] = 'bearer-token';
        mockLocalStorage['user'] = '{"role":"VENDOR"}';
        mockCookies['role'] = 'VENDOR';

        // Mock window.location.href assignment
        const originalLocation = global.window.location;
        delete (global.window as any).location;
        global.window.location = { href: '' } as any;

        await apiRequest('/secure-route');

        expect(global.localStorage.removeItem).toHaveBeenCalledWith('token');
        expect(global.localStorage.removeItem).toHaveBeenCalledWith('user');
        expect(mockCookies['role']).toBeUndefined();
        expect(global.window.location.href).toBe('/auth/login');

        // Restore
        global.window.location = originalLocation;
    });
});
