import { Component } from '@angular/core';
import { inject , OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../services/product';
import { Product } from '../models/product';
import { CartService } from '../services/cart';
@Component({
  selector: 'app-product-details',
  standalone: false,
  styleUrl: './product-details.css',
  templateUrl: './product-details.html',
})
export class ProductDetails {

//   route = inject(ActivatedRoute);

// productService = inject(ProductService);

// productId: number = Number(this.route.snapshot.params['id']);

// product: Product | undefined =
//     this.productService.getProductById(this.productId);

// getFinalPrice(price: number, discount: number): number {
//     return price - (price * discount / 100);

//}
  
    route = inject(ActivatedRoute);

    productService = inject(ProductService);

    cartService = inject(CartService);

    productId: number = 0;

    product: Product | undefined;

    quantity: number = 1;

    ngOnInit(): void {

        this.productId = Number(this.route.snapshot.params['id']);

        this.productService.getProductById(this.productId)
            .subscribe(data => {

                this.product = data;

            });
    }

    getFinalPrice(price: number, discount: number): number {

        return price - (price * discount / 100);

    }

    increaseQuantity(): void {

        if (this.product && this.quantity < this.product.stock) {

            this.quantity++;

        }
    }

    decreaseQuantity(): void {

        if (this.quantity > 1) {

            this.quantity--;

        }
    }

    addToCart(): void {

        if (this.product) {

            this.cartService.addToCart(
                this.product,
                this.quantity
            );

        }
    }
}
