import { Component , inject  } from '@angular/core';
import { ProductService } from '../services/product';
import { Product } from '../models/product';
@Component({
  selector: 'app-categories',
  standalone: false,
  styleUrl: './categories.css',
  templateUrl: './categories.html',
})
export class Categories {

   productService = inject(ProductService);
 
 
  products: Product[] = this.productService.getProducts();
  

  categories: string[] =[...new Set(this.products.map(p => p.category))]
  

  getCategoryCount(category: string): number {
    return this.products.filter(p => p.category === category).length;
}
filteredProducts: Product[] = [];
 selectedCategory: string = "";

selectCategory(category: string): void {
    this.selectedCategory = category;

    this.filteredProducts = this.products.filter(
        p => p.category === this.selectedCategory
    );
}
}
