import { Component , inject } from '@angular/core';
import { ProductService } from '../services/product';
import { Product } from '../models/product';
@Component({
  selector: 'app-products',
  standalone: false,
  styleUrl: './products.css',
  templateUrl: './products.html',
})
export class Products {

  productService=inject(ProductService);
  products: Product[] = this.productService.getProducts();

}
