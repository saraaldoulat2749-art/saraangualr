import { Component } from '@angular/core';
import { inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../services/product';
import { Product } from '../models/product';
@Component({
  selector: 'app-product-details',
  standalone: false,
  styleUrl: './product-details.css',
  templateUrl: './product-details.html',
})
export class ProductDetails {

  route = inject(ActivatedRoute);

productService = inject(ProductService);

productId: number = Number(this.route.snapshot.params['id']);

product: Product | undefined =
    this.productService.getProductById(this.productId);

getFinalPrice(price: number, discount: number): number {
    return price - (price * discount / 100);
}
}
