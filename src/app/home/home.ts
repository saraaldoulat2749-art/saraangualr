import { Component, inject, OnInit } from '@angular/core';
import { ProductService } from '../service/product.service';
import { Product } from '../models/product.model';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.html',
  styleUrl: './home.css'
})

export class Home implements OnInit {

  productService = inject(ProductService);

  featuredProducts: Product[] =
    this.productService.getProducts().slice(0, 3);

  totalProducts: number = 0;

  availableProducts: number = 0;

  ngOnInit(): void {

    this.productService.getProductCount().subscribe(data => {
      this.totalProducts = data;
    });

    this.productService.getAvailableProductCount().subscribe(data => {
      this.availableProducts = data;
    });

  }

}