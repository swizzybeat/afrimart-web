export type Role = 'BUYER' | 'VENDOR' | 'COURIER' | 'ADMIN';

export interface User {
    id: number;
    email: string;
    fullName: string;
    phone?: string;
    role: Role;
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
    fullName?: string;
}

export interface BaseProduct {
    id: number;
    name: string;
    description: string;
    brand: string;
    category: string;
    attributes: string;
}

export interface VendorProduct {
    id: number;
    vendorId: number;
    baseProductId: number;
    price: number;
    stock: number;
    images: string;
    estimatedDeliveryDays: number;
    rating: number;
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

export interface Cart {
    id: number;
    userId: number;
    items: CartItem[];
    totalPrice: number;
    totalItems: number;
}

export interface OrderItem {
    id: number;
    orderId: number;
    vendorProductId: number;
    quantity: number;
    price: number;
    productName: string;
    productImage: string;
}

export interface Order {
    id: number;
    userId: number;
    status: string;
    totalAmount: number;
    deliveryAddress: string;
    createdAt: string;
    items?: OrderItem[];
}
