import { toast } from "sonner";
import { User } from "./types";
import { env } from "./env";

export const API_BASE_URL = env.NEXT_PUBLIC_API_URL;

export const ROLES = {
    BUYER: 'BUYER',
    VENDOR: 'VENDOR',
    COURIER: 'COURIER',
    ADMIN: 'ADMIN'
} as const;

export async function apiRequest(endpoint: string, options: RequestInit = {}) {
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;

    // Only append Authorization for internal requests
    let isInternal = endpoint.startsWith('/');
    if (!isInternal) {
        try {
            const urlObj = new URL(endpoint);
            const baseUrlObj = new URL(API_BASE_URL);
            isInternal = urlObj.origin === baseUrlObj.origin;
        } catch {
            isInternal = false;
        }
    }

    const headers: HeadersInit = {
        'Content-Type': 'application/json',
        ...(token && isInternal ? { 'Authorization': `Bearer ${token}` } : {}),
        ...options.headers,
    };

    const url = endpoint.startsWith('http') ? endpoint : `${API_BASE_URL}${endpoint}`;

    try {
        const response = await fetch(url, {
            ...options,
            headers,
        });

        if (response.status === 401) {
            if (typeof window !== 'undefined') {
                localStorage.removeItem('token');
                localStorage.removeItem('user');
                document.cookie = "role=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC";
                window.location.href = '/auth/login';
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

export function setUserSession(token: string, user: User) {
    if (typeof window === 'undefined') return;
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
    // Set in cookies for middleware protection
    const expires = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toUTCString();
    const secure = typeof window !== 'undefined' && window.location.protocol === 'https:' ? '; secure' : '';
    document.cookie = `role=${user.role}; path=/; expires=${expires}; samesite=lax${secure}`;
    document.cookie = `token=${token}; path=/; expires=${expires}; samesite=lax${secure}`;
}
