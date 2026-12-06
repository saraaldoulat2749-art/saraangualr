import { Component , inject , OnInit } from '@angular/core';
import { ProductService } from '../services/product';
import { Product } from '../models/product';
@Component({
  selector: 'app-categories',
  standalone: false,
  styleUrl: './categories.css',
  templateUrl: './categories.html',
})
export class Categories {

//    productService = inject(ProductService);
 
 
//   products: Product[] = this.productService.getProducts();
  

//   categories: string[] =[...new Set(this.products.map(p => p.category))]
  

//   getCategoryCount(category: string): number {
//     return this.products.filter(p => p.category === category).length;
// }
// filteredProducts: Product[] = [];
//  selectedCategory: string = "";

// selectCategory(category: string): void {
//     this.selectedCategory = category;

//     this.filteredProducts = this.products.filter(
//         p => p.category === this.selectedCategory
//     );
// }


    productService = inject(ProductService);

    products: Product[] = [];

    filteredProducts: Product[] = [];

    selectedCategory: string = "";

    categories: string[] = [
        "laptops",
        "smartphones",
        "tablets",
        "mobile-accessories"
    ];

    ngOnInit(): void {

        this.productService.getProducts().subscribe(data => {

            this.products = data.products.filter(p =>
                this.categories.includes(p.category)
            );

        });
    }

    getCategoryCount(category: string): number {

        return this.products.filter(p =>
            p.category === category
        ).length;

    }

    selectCategory(category: string): void {

        this.selectedCategory = category;

        this.productService.getProductsByCategory(category)
            .subscribe(data => {

                this.filteredProducts = data.products;

            });
    }
}
