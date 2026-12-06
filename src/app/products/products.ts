// import { Component , inject } from '@angular/core';
// import { ProductService } from '../services/product';
// import { Product } from '../models/product';
// @Component({
//   selector: 'app-products',
//   standalone: false,
//   styleUrl: './products.css',
//   templateUrl: './products.html',
// })
// export class Products {

//   // productService=inject(ProductService);
//   // products: Product[] = this.productService.getProducts();
//  productService = inject(ProductService);

//     products: Product[] = [];

//     electronicsCategories: string[] = [
//         "laptops",
//         "smartphones",
//         "tablets",
//         "mobile-accessories"
//     ];

//     ngOnInit(): void {
//         this.productService.getProducts().subscribe(data => {

//             this.products = data.products.filter(p =>
//                 this.electronicsCategories.includes(p.category)
//             );

//         });
//     }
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
    selector: 'app-products',
    standalone: false,
    templateUrl: './products.html',
    styleUrl: './products.css'
})
export class Products implements OnInit {

    productService = inject(ProductService);

    cdr = inject(ChangeDetectorRef);

    products: Product[] = [];

    electronicsCategories: string[] = [
        "laptops",
        "smartphones",
        "tablets",
        "mobile-accessories"
    ];

    ngOnInit(): void {

        this.productService.getProducts().subscribe({

            next: (data) => {

                console.log("API Data:", data);

                this.products = data.products.filter(p =>
                    this.electronicsCategories.includes(p.category)
                );

                console.log("Products:", this.products);

                this.cdr.markForCheck();

            },

            error: (err) => {

                console.error("API Error:", err);

            }

        });

    }

}