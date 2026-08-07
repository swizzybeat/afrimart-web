export type Role = 'BUYER' | 'VENDOR' | 'COURIER' | 'ADMIN';

export interface User {
    id: number;
    email: string;
    fullName: string;
    phoneNumber?: string;
    role: Role;
    createdAt?: string;
}

export interface Vendor {
    id: number;
    userId: number;
    fullName: string;
    storeName: string;
    description?: string;
    address?: string;
    status: 'PENDING' | 'APPROVED' | 'SUSPENDED';
}

export interface BaseProduct {
    id: number;
    name: string;
    description: string;
    category: string;
    brand?: string;
}

export interface VendorProduct {
    id: number;
    vendorId: number;
    baseProductId: number;
    price: number;
    stock: number;
    images: string; // JSON string array of URLs
    rating?: number;
    estimatedDeliveryDays?: number;
    baseProduct: BaseProduct;
    vendor?: Vendor;
}

export interface CartItem {
    id: number;
    cartId: number;
    vendorProductId: number;
    quantity: number;
    priceAtAdd: number;
    vendorProduct: VendorProduct;
}

export interface OrderItem {
    id: number;
    orderId: number;
    vendorProductId: number;
    quantity: number;
    priceAtPurchase: number;
    vendorProduct: VendorProduct;
}
