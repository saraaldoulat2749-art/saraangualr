import { Component, inject, OnInit } from '@angular/core';
import { OrderService } from '../services/order';
import { OrderConfirmationData } from '../models/order';

@Component({
    selector: 'app-order-confirmation',
    standalone: false,
    templateUrl: './order-confirmation.html',
    styleUrl: './order-confirmation.css'
})
export class OrderConfirmation implements OnInit {

    orderService = inject(OrderService);

    confirmation: OrderConfirmationData | undefined;

    ngOnInit(): void {

        this.confirmation = this.orderService.getConfirmation();

    }

}