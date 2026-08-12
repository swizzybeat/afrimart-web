import { describe, it, expect, beforeEach, vi } from 'vitest';
import { getCurrentUser, setUserSession } from './api';

describe('api.ts helpers', () => {
    beforeEach(() => {
        // Stub global window and document/localStorage
        const mockLocalStorage = {
            getItem: vi.fn(),
            setItem: vi.fn(),
            removeItem: vi.fn(),
        };

        vi.stubGlobal('window', {
            location: { href: '' },
            document: { cookie: '' },
        });

        vi.stubGlobal('localStorage', mockLocalStorage);
        vi.stubGlobal('document', { cookie: '' });
    });

    it('should set and get user session properly', () => {
        const token = 'test-token-123';
        const user = { role: 'VENDOR', fullName: 'John Vendor' };

        const mockSetItem = vi.fn();
        const mockGetItem = vi.fn((key) => {
            if (key === 'user') return JSON.stringify(user);
            if (key === 'token') return token;
            return null;
        });

        vi.stubGlobal('window', {});
        vi.stubGlobal('localStorage', {
            setItem: mockSetItem,
            getItem: mockGetItem,
            removeItem: vi.fn(),
        });
        vi.stubGlobal('document', { cookie: '' });

        setUserSession(token, user);

        expect(mockSetItem).toHaveBeenCalledWith('token', token);
        expect(mockSetItem).toHaveBeenCalledWith('user', JSON.stringify(user));

        const fetchedUser = getCurrentUser();
        expect(fetchedUser).toEqual(user);
    });
});
