import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import {
    Order,
    OrderResponse,
    OrderConfirmationData
} from '../models/order';

@Injectable({
    providedIn: 'root'
})
export class OrderService {

    http = inject(HttpClient);

    apiUrl: string = "https://dummyjson.com/carts/add";

    confirmation: OrderConfirmationData | undefined;

    placeOrder(order: Order) {

        return this.http.post<OrderResponse>(this.apiUrl, {

            userId: order.userId,

            products: order.products

        });

    }

    saveConfirmation(data: OrderConfirmationData): void {

        this.confirmation = data;

    }

    getConfirmation(): OrderConfirmationData | undefined {

        return this.confirmation;

    }

}