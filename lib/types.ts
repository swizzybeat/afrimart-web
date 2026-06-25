export interface User {
    id: number;
    fullName: string;
    email: string;
    role: 'BUYER' | 'VENDOR' | 'COURIER' | 'ADMIN';
    phoneNumber?: string;
}

export interface BaseProduct {
    id: number;
    name: string;
    description: string;
    brand: string;
}

export interface VendorProduct {
    id: number;
    baseProduct: BaseProduct;
    price: number;
    images: string; // JSON string
    rating: number;
    estimatedDeliveryDays: number;
    vendor?: {
        fullName: string;
    };
}

export interface CartItem {
    id: number;
    vendorProduct: VendorProduct;
    quantity: number;
    priceAtAdd: number;
}

export interface Cart {
    items: CartItem[];
    totalItems: number;
    totalPrice: number;
}
