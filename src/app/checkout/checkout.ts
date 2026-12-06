import { Component, inject, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { CartService } from '../services/cart';
import { CartItem } from '../models/cart-item';
import { Customer } from '../models/customer';
import { OrderService } from '../services/order';
import { Order } from '../models/order';

@Component({
    selector: 'app-checkout',
    standalone: false,
    templateUrl: './checkout.html',
    styleUrl: './checkout.css'
})
export class Checkout {

    cartService = inject(CartService);

    orderService = inject(OrderService);

    router = inject(Router);

    cdr = inject(ChangeDetectorRef);

    orderId: number = 0;

    successMessage: string = "";

    errorMessage: string = "";

    isSubmitting: boolean = false;

    customer: Customer = {

        fullName: "",
        email: "",
        phone: "",
        address: ""

    };

    getCartItems(): CartItem[] {

        return this.cartService.getCartItems();

    }

    getTotal(): number {

        return this.cartService.getTotal();

    }

    placeOrder(): void {

        if (this.getCartItems().length === 0 ||
            this.isSubmitting ||
            this.orderId !== 0) {

            return;

        }

        let items = this.getCartItems().map(item => ({

            product: { ...item.product },

            quantity: item.quantity

        }));

        let order: Order = {

            userId: 1,

            customer: { ...this.customer },

            products: items.map(item => ({

                id: item.product.id,

                quantity: item.quantity

            })),

            total: this.getTotal()

        };

        this.isSubmitting = true;

        this.errorMessage = "";

        this.orderService.placeOrder(order).subscribe({

            next: (response) => {

                this.orderId = response.id;

                this.orderService.saveConfirmation({

                    orderId: response.id,

                    customer: order.customer,

                    items: items,

                    total: order.total

                });

                this.cartService.clearCart();

                this.isSubmitting = false;

                this.router.navigate(['/order-confirmation']);

            },

            error: () => {

                this.errorMessage = "Failed to place order.";

                this.isSubmitting = false;

                this.cdr.markForCheck();

            }

        });

    }

}