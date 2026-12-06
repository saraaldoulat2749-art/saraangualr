import { Component , inject , OnInit  } from '@angular/core';
import { ProductService } from '../services/product';
import { Product } from '../models/product';
@Component({
  selector: 'app-home',
  standalone: false,
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {

  // Message : string ="Welcome To Electroshop";


  // productService = inject(ProductService);
 
 
  // products: Product[] = this.productService.getProducts();

  
  // totalProducts: number =this.products.length;


  // availableProducts: number = this.products.filter(p => p.isAvailable).length;

  // discountedProducts: number = this.products.filter(p => p.discount).length;
   productService = inject(ProductService);

    Message: string = "Welcome to ElectroShop";

    products: Product[] = [];

    totalProducts: number = 0;
    availableProducts: number = 0;
    discountedProducts: number = 0;

    electronicsCategories: string[] = [
        "laptops",
        "smartphones",
        "tablets",
        "mobile-accessories"
    ];

    ngOnInit(): void {

        this.productService.getProducts().subscribe(data => {

            this.products = data.products.filter(p =>
                this.electronicsCategories.includes(p.category)
            );

            this.totalProducts = this.products.length;

            this.availableProducts = this.products.filter(p =>
                p.stock > 0
            ).length;

            this.discountedProducts = this.products.filter(p =>
                p.discountPercentage > 0
            ).length;

        });
    }
}

