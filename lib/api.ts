import { toast } from "sonner";

export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export const ROLES = {
    BUYER: 'BUYER',
    VENDOR: 'VENDOR',
    COURIER: 'COURIER',
    ADMIN: 'ADMIN'
} as const;

export async function apiRequest(endpoint: string, options: RequestInit = {}) {
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;

    // Secure token leakage check: only send authorization token if target URL is internal or relative
    let isInternal = true;
    if (endpoint.startsWith('http://') || endpoint.startsWith('https://')) {
        try {
            const targetOrigin = new URL(endpoint).origin;
            const allowedOrigin = new URL(API_BASE_URL).origin;
            isInternal = targetOrigin === allowedOrigin;
        } catch {
            isInternal = false;
        }
    }

    const headers = {
        'Content-Type': 'application/json',
        ...(token && isInternal ? { 'Authorization': `Bearer ${token}` } : {}),
        ...options.headers,
    };

    try {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, {
            ...options,
            headers,
        });

        if (response.status === 401) {
            if (typeof window !== 'undefined') {
                logout();
            }
        }

        if (!response.ok && response.status !== 401) {
            const errorData = await response.json().catch(() => ({}));
            console.error(`API Error [${response.status}]:`, errorData);
            // toast.error(errorData.detail || "Something went wrong");
        }

        return response;
    } catch (error) {
        console.error("Network Error:", error);
        if (typeof window !== 'undefined') {
            toast.error("Network error. Please check your connection.");
        }
        throw error;
    }
}

export function getCurrentUser() {
    if (typeof window === 'undefined') return null;
    const userStr = localStorage.getItem('user');
    if (!userStr) return null;
    try {
        return JSON.parse(userStr);
    } catch {
        return null;
    }
}

export function logout() {
    if (typeof window === 'undefined') return;
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    document.cookie = "role=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC";
    document.cookie = "token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC";
    window.dispatchEvent(new CustomEvent('auth-change'));
    window.location.href = '/auth/login';
}

export function setUserSession(token: string, user: any) {
    if (typeof window === 'undefined') return;
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
    // Set in cookies for middleware protection
    const expires = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toUTCString();
    const secureFlag = window.location.protocol === 'https:' ? '; Secure' : '';
    document.cookie = `role=${user.role}; path=/; expires=${expires}; SameSite=Lax${secureFlag}`;
    document.cookie = `token=${token}; path=/; expires=${expires}; SameSite=Lax${secureFlag}`;
    window.dispatchEvent(new CustomEvent('auth-change'));
}
