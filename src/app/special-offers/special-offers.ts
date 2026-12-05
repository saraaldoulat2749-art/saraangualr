import { Component } from '@angular/core';
import { inject } from '@angular/core';
import { ProductService } from '../services/product';
import { Product } from '../models/product';
@Component({
  selector: 'app-special-offers',
  standalone: false,
  styleUrl: './special-offers.css',
  templateUrl: './special-offers.html',
})
export class SpecialOffers {
  productService = inject(ProductService);

products: Product[] = this.productService.getProducts();

specialOffers: Product[] = this.products.filter(p => p.discount > 0);

getFinalPrice(price: number, discount: number): number {
    return price - (price * discount / 100);
}
}
