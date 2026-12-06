import { Injectable } from '@angular/core';
import { Product } from '../models/product';
import { CartItem } from '../models/cart-item';

@Injectable({
    providedIn: 'root'
})
export class CartService {

    cartItems: CartItem[] = [];

    addToCart(product: Product, quantity: number): void {

        let existingItem = this.cartItems.find(item =>
            item.product.id === product.id
        );

        if (!Number.isInteger(quantity) || quantity <= 0) {
            return;
        }

        if (existingItem) {

            if (existingItem.quantity + quantity <= product.stock) {
                existingItem.quantity += quantity;
            }

        } else {

            if (quantity <= product.stock) {
                this.cartItems.push({
                    product: product,
                    quantity: quantity
                });
            }

        }
    }

    getCartItems(): CartItem[] {

        return this.cartItems;

    }

    removeFromCart(id: number): void {

        this.cartItems = this.cartItems.filter(item =>
            item.product.id !== id
        );

    }

    getFinalPrice(product: Product): number {

        return Number((product.price -
            (product.price * product.discountPercentage / 100))
            .toFixed(2));

    }

    getSubtotal(item: CartItem): number {

        return this.getFinalPrice(item.product) * item.quantity;

    }

    getTotal(): number {

        let total: number = 0;

        for (let item of this.cartItems) {

            total += this.getSubtotal(item);

        }

        return total;

    }

    clearCart(): void {

        this.cartItems = [];

    }
}