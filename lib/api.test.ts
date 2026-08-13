import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { apiRequest, logout, setUserSession, API_BASE_URL } from './api';

// Mock global fetch
const mockFetch = vi.fn();
global.fetch = mockFetch;

// Mock window and document properties
const originalWindow = global.window;
const originalDocument = global.document;

describe('api.ts - apiRequest and authentication helper functions', () => {
    let store: Record<string, string> = {};
    let cookies: string[] = [];

    beforeEach(() => {
        vi.clearAllMocks();
        store = {};
        cookies = [];

        const mockLocalStorage = {
            getItem: vi.fn((key) => store[key] || null),
            setItem: vi.fn((key, value) => { store[key] = value.toString(); }),
            removeItem: vi.fn((key) => { delete store[key]; }),
            clear: vi.fn(() => { store = {}; }),
        };

        // Set up client-side environment simulation
        global.window = {
            location: { href: '' } as any,
            dispatchEvent: vi.fn(),
            CustomEvent: class {
                type: string;
                constructor(type: string) {
                    this.type = type;
                }
            } as any,
            localStorage: mockLocalStorage,
        } as any;

        // Ensure global.localStorage is also defined for the test context
        global.localStorage = mockLocalStorage as any;

        global.document = {
            get cookie() {
                return cookies.join('; ');
            },
            set cookie(val) {
                cookies.push(val);
            }
        } as any;
    });

    afterEach(() => {
        global.window = originalWindow;
        global.document = originalDocument;
        delete (global as any).localStorage;
    });

    it('apiRequest appends Authorization header if endpoint is internal', async () => {
        window.localStorage.setItem('token', 'fake-jwt-token');
        mockFetch.mockResolvedValueOnce({
            ok: true,
            status: 200,
            json: async () => ({ success: true })
        });

        await apiRequest('/test-endpoint');

        expect(mockFetch).toHaveBeenCalledWith(
            `${API_BASE_URL}/test-endpoint`,
            expect.objectContaining({
                headers: expect.objectContaining({
                    'Authorization': 'Bearer fake-jwt-token',
                    'Content-Type': 'application/json'
                })
            })
        );
    });

    it('apiRequest does NOT append Authorization header if endpoint is external', async () => {
        window.localStorage.setItem('token', 'fake-jwt-token');
        mockFetch.mockResolvedValueOnce({
            ok: true,
            status: 200,
            json: async () => ({ success: true })
        });

        await apiRequest('https://external-api.com/test-endpoint');

        expect(mockFetch).toHaveBeenCalledWith(
            `${API_BASE_URL}https://external-api.com/test-endpoint`,
            expect.objectContaining({
                headers: {
                    'Content-Type': 'application/json'
                }
            })
        );
    });

    it('setUserSession sets localStorage and document cookies correctly', () => {
        setUserSession('new-token', { role: 'VENDOR' });
        expect(window.localStorage.setItem).toHaveBeenCalledWith('token', 'new-token');
        expect(window.localStorage.setItem).toHaveBeenCalledWith('user', JSON.stringify({ role: 'VENDOR' }));
        expect(document.cookie).toContain('token=new-token');
        expect(document.cookie).toContain('role=VENDOR');
    });

    it('logout clears storage and document cookies correctly', () => {
        logout();
        expect(window.localStorage.removeItem).toHaveBeenCalledWith('token');
        expect(window.localStorage.removeItem).toHaveBeenCalledWith('user');
        expect(document.cookie).toContain('token=;');
        expect(document.cookie).toContain('role=;');
    });
});
