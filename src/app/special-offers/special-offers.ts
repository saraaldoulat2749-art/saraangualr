// import { Component } from '@angular/core';
// import { inject , OnInit} from '@angular/core';
// import { ProductService } from '../services/product';
// import { Product } from '../models/product';
// @Component({
//   selector: 'app-special-offers',
//   standalone: false,
//   styleUrl: './special-offers.css',
//   templateUrl: './special-offers.html',
// })
// export class SpecialOffers {
//   productService = inject(ProductService);

// products: Product[] = this.productService.getProducts();

// specialOffers: Product[] = this.products.filter(p => p.discount > 0);

// getFinalPrice(price: number, discount: number): number {
//     return price - (price * discount / 100);
// }
import {
    Component,
    inject,
    OnInit,
    ChangeDetectorRef
} from '@angular/core';

import { ProductService } from '../services/product';
import { Product } from '../models/product';

@Component({
    selector: 'app-special-offers',
    standalone: false,
    templateUrl: './special-offers.html',
    styleUrl: './special-offers.css'
})
export class SpecialOffers implements OnInit {

    productService = inject(ProductService);

    cdr = inject(ChangeDetectorRef);

    specialOffers: Product[] = [];

    electronicsCategories: string[] = [
        "laptops",
        "smartphones",
        "tablets",
        "mobile-accessories"
    ];

    ngOnInit(): void {

        this.productService.getProducts().subscribe({

            next: (data) => {

                this.specialOffers = data.products.filter(p =>
                    this.electronicsCategories.includes(p.category)
                    && p.discountPercentage > 0
                );

                this.cdr.markForCheck();

                console.log("Offers:", this.specialOffers);

            },

            error: (err) => {

                console.error("API Error:", err);

            }

        });

    }

    getFinalPrice(price: number, discount: number): number {

        return price - (price * discount / 100);

    }

}

