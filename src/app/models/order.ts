import { Customer } from './customer';
import { CartItem } from './cart-item';
export interface OrderProduct {
    id: number;
    quantity: number;
}

export interface Order {
    userId: number;
    customer: Customer;
    products: OrderProduct[];
    total: number;
}

export interface OrderResponse {
    id: number;
    userId: number;
    total: number;
    discountedTotal: number;
    totalQuantity: number;
}
export interface OrderConfirmationData {

    orderId: number;

    customer: Customer;

    items: CartItem[];

    total: number;

}