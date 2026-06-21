export type Role = 'BUYER' | 'VENDOR' | 'COURIER' | 'ADMIN';

export interface User {
    id: string;
    email: string;
    name: string;
    role: Role;
    avatar?: string;
    fullName?: string;
}

export interface Message {
    id: string;
    orderId: string;
    content: string;
    senderId: string;
    sender?: User;
    createdAt: string;
}

export interface Courier {
    id: string;
    fullName: string;
    rating: number;
    vehicleType?: string;
}

export interface Bid {
    id: string;
    courierId: string;
    bidAmount: number;
    eta: number;
    score: number;
    courier: Courier;
}

export interface VendorProduct {
    id: number;
    vendorId: number;
    productId: number;
    price: number;
    stock: number;
    images: string; // JSON string
    rating?: number;
    baseProduct: {
        name: string;
        brand?: string;
    };
    estimatedDeliveryDays?: number;
    vendor?: {
        fullName: string;
    };
}

export interface CartItem {
    id: number;
    vendorProductId: number;
    quantity: number;
    priceAtAdd: number;
    vendorProduct: VendorProduct;
}

export interface Cart {
    id: number;
    userId: number;
    items: CartItem[];
    totalItems: number;
    totalPrice: number;
}

export interface Address {
    id: number;
    userId: number;
    addressLine: string;
    city: string;
    state: string;
    postalCode: string;
    isDefault: boolean;
}

export interface CheckoutPreview {
    subtotal: number;
    delivery_total: number;
    tax_total: number;
    grand_total: number;
    vendor_count: number;
}

export interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
    image: string;
    category: string;
    vendorId: string;
    stock: number;
}

export interface OrderItem extends Product {
    quantity: number;
}

export interface Order {
    id: string;
    buyerId: string;
    items: OrderItem[];
    total: number;
    status: 'PENDING' | 'PROCESSING' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED';
    createdAt: string;
}
