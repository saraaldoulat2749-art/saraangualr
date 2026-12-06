import { Component, inject } from '@angular/core';
import { CartService } from '../services/cart';
import { CartItem } from '../models/cart-item';

@Component({
    selector: 'app-shopping-cart',
    standalone: false,
    templateUrl: './shopping-cart.html',
    styleUrl: './shopping-cart.css'
})
export class ShoppingCart {

    cartService = inject(CartService);

    getCartItems(): CartItem[] {

        return this.cartService.getCartItems();

    }

    removeItem(id: number): void {

        this.cartService.removeFromCart(id);

    }

    getSubtotal(item: CartItem): number {

        return this.cartService.getSubtotal(item);

    }

    getTotal(): number {

        return this.cartService.getTotal();

    }

    clearCart(): void {

        this.cartService.clearCart();

    }
}