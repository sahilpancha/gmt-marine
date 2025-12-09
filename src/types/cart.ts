// Product color/finish type
export interface ProductColor {
    id: string;
    name: string;
    label: string;
}

// Product type
export interface Product {
    id: string;
    name: string;
    dimensions: string;
    price: number;
    image: string;
    finishes: string;
    availableColors: ProductColor[];
    isPremium?: boolean;
    inStock?: boolean;
}

// Cart item type
export interface CartItem {
    product: Product;
    selectedColor: ProductColor;
    quantity: number;
}

// Cart context type
export interface CartContextType {
    cartItems: CartItem[];
    addToCart: (product: Product, selectedColor: ProductColor, quantity: number) => void;
    removeFromCart: (productId: string, colorId: string) => void;
    updateQuantity: (productId: string, colorId: string, quantity: number) => void;
    clearCart: () => void;
    getTotalItems: () => number;
    getTotalPrice: () => number;
    isCartOpen: boolean;
    openCart: () => void;
    closeCart: () => void;
}
