import { Component , inject  } from '@angular/core';
import { ProductService } from '../services/product';
import { Product } from '../models/product';
@Component({
  selector: 'app-home',
  standalone: false,
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {

  Message : string ="Welcome To Electroshop";


  productService = inject(ProductService);
 
 
  products: Product[] = this.productService.getProducts();

  
  totalProducts: number =this.products.length;


  availableProducts: number = this.products.filter(p => p.isAvailable).length;

  discountedProducts: number = this.products.filter(p => p.discount).length;
}

