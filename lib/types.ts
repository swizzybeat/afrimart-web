export type Role = 'BUYER' | 'VENDOR' | 'COURIER' | 'ADMIN';

export interface User {
    id: number;
    email: string;
    fullName: string;
    role: Role;
    phone?: string;
}

export interface Vendor {
    id: number;
    userId: number;
    storeName: string;
    businessAddress: string;
    latitude: number | null;
    longitude: number | null;
    averageRating: number;
    reviewCount: number;
    categories: string[];
}
