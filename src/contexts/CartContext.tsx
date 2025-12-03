'use client';

import React, { createContext, useContext, useState, useCallback } from 'react';
import { CartItem, Product, ProductColor, CartContextType } from '@/types/cart';

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
    const [cartItems, setCartItems] = useState<CartItem[]>([]);
    const [isCartOpen, setIsCartOpen] = useState(false);

    const addToCart = useCallback((product: Product, selectedColor: ProductColor, quantity: number) => {
        setCartItems((prevItems) => {
            // Check if item with same product and color already exists
            const existingItemIndex = prevItems.findIndex(
                (item) => item.product.id === product.id && item.selectedColor.id === selectedColor.id
            );

            if (existingItemIndex > -1) {
                // Update quantity of existing item
                const newItems = [...prevItems];
                newItems[existingItemIndex].quantity += quantity;
                return newItems;
            } else {
                // Add new item
                return [...prevItems, { product, selectedColor, quantity }];
            }
        });
    }, []);

    const removeFromCart = useCallback((productId: string, colorId: string) => {
        setCartItems((prevItems) =>
            prevItems.filter(
                (item) => !(item.product.id === productId && item.selectedColor.id === colorId)
            )
        );
    }, []);

    const updateQuantity = useCallback((productId: string, colorId: string, quantity: number) => {
        if (quantity < 1) return;

        setCartItems((prevItems) =>
            prevItems.map((item) =>
                item.product.id === productId && item.selectedColor.id === colorId
                    ? { ...item, quantity }
                    : item
            )
        );
    }, []);

    const clearCart = useCallback(() => {
        setCartItems([]);
    }, []);

    const getTotalItems = useCallback(() => {
        return cartItems.reduce((total, item) => total + item.quantity, 0);
    }, [cartItems]);

    const getTotalPrice = useCallback(() => {
        return cartItems.reduce((total, item) => total + item.product.price * item.quantity, 0);
    }, [cartItems]);

    const openCart = useCallback(() => {
        setIsCartOpen(true);
    }, []);

    const closeCart = useCallback(() => {
        setIsCartOpen(false);
    }, []);

    const value: CartContextType = {
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getTotalItems,
        getTotalPrice,
        isCartOpen,
        openCart,
        closeCart,
    };

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
    const context = useContext(CartContext);
    if (context === undefined) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
}
