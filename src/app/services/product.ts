import {  Injectable , inject } from '@angular/core';
import { Product , ProductsResponse } from '../models/product';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
      http = inject(HttpClient);

    apiUrl: string = "https://dummyjson.com/products";

    getProducts() {
        return this.http.get<ProductsResponse>(
            this.apiUrl + '?limit=0'
        );
    }

    getProductById(id: number) {
        return this.http.get<Product>(
            `${this.apiUrl}/${id}`
        );
    }

    getProductsByCategory(category: string) {
        return this.http.get<ProductsResponse>(
            `${this.apiUrl}/category/${category}`
        );
    }
// products: Product[] = [
//   {
//     id: 1,
//     title: "HP Laptop",
//     description: "Powerful laptop for work and study",
//     price: 750,
//     category: "Laptops",
//     thumbnail: "images/hp.jpg",
//     discountPercentage: 15,
//     stock: 10,
//     rating: 4.5,
//     images: ["images/hp1.jpg", "images/hp2.jpg"]
//   },
//   {
//     id: 2,
//     title: "Dell Laptop",
//     description: "High performance laptop",
//     price: 850,
//     category: "Laptops",
//     thumbnail: "images/dell.jpg",
//     discountPercentage: 20,
//     stock: 5,
//     rating: 4.7,
//     images: ["images/dell1.jpg", "images/dell2.jpg"]
//   },            
//     discount: 15
//   },
//   {
//     id: 2,
//     title: "Dell Laptop",
//     description: "High performance laptop",
//     price: 850,
//     category: "Laptops",
//     thumbnail: "images/dell.jpg",
//     discountPercentage: 20,
//     stock: 5,
//     rating: 4.7,
//     images: ["images/dell1.jpg", "images/dell2.jpg"]
//   },                      
//     discount: 20
//   },
//   {
//     id: 3,
//     title: "Lenovo Laptop",
//     description: "Lightweight laptop for everyday use",
//     price: 550,
//     category: "Laptops",
//     thumbnail: "images/lenovo.jpg",
//     discountPercentage: 0,
//     stock: 0,
//     rating: 4.3,
//     images: ["images/lenovo1.jpg", "images/lenovo2.jpg"]
//   },      
//     discount: 0
//   },
//   {
//     id: 4,
//     title: "iPhone 16",
//     description: "Smartphone with advanced camera",
//     price: 900,
//     category: "Smartphones",
//     thumbnail: "images/iphone.jpg",
//     discountPercentage: 10,
//     stock: 10,
//     rating: 4.8,
//     images: ["images/iphone1.jpg", "images/iphone2.jpg"]
//   },  
//     discount: 10
//   },
//   {
//     id: 5,
//     title: "Samsung Galaxy",
//     description: "Smartphone with high resolution display",
//     price: 650,
//     category: "Smartphones",
//     thumbnail: "images/samsung.jpg",
//     discountPercentage: 5,
//     stock: 15,
//     rating: 4.6,
//     images: ["images/samsung1.jpg", "images/samsung2.jpg"]
//   },          
//     discount: 5
//   },
//   {
//     id: 6,
//     title: "Wireless Mouse",
//     description: "Comfortable wireless mouse",
//     price: 20,
//     category: "Accessories",
//     thumbnail: "images/mouse.jpg",
//     discountPercentage: 0,
//     stock: 10,
//     rating: 4.2,
//     images: ["images/mouse1.jpg", "images/mouse2.jpg"]
//   },
//   {
//     id: 7,
//     title: "Mechanical Keyboard",
//     description: "Mechanical keyboard with RGB lighting",
//     price: 65,
//     category: "Accessories",
//     thumbnail: "images/keyboard.jpg",
//     discountPercentage: 10,
//     stock: 5,
//     rating: 4.5,
//     images: ["images/keyboard1.jpg", "images/keyboard2.jpg"]            
//   },
//   {
//     id: 8,
//     title: "Wireless Headphones",
//     description: "Headphones with noise cancellation",
//     price: 120,
//     category: "Accessories",
//     thumbnail: "images/headphones.jpg",
//     discountPercentage: 25,
//     stock: 5,
//     rating: 4.4,
//     images: ["images/headphones1.jpg", "images/headphones2.jpg"]
//   },
//     discount: 25
//   },
//   {
//     id: 9,
//     title: "PlayStation 5",
//     description: "Next generation gaming console",
//     price: 500,
//     category: "Gaming",
//     thumbnail: "images/playstation.jpg",
//     discountPercentage: 0,
//     stock: 5,
//     rating: 4.8,
//     images: ["images/playstation1.jpg", "images/playstation2.jpg"]
//   },    
//     discount: 0
//   },
//   {
//     id: 10,
//     title: "Gaming Controller",
//     description: "Wireless controller for gaming",
//     price: 60,
//     category: "Gaming",
//     thumbnail: "images/controller.jpg",
//     discountPercentage: 15,
//     stock: 5,
//     rating: 4.3,
//     images: ["images/controller1.jpg", "images/controller2.jpg"]
//   },
//     discount: 15
//   },
//   {
//     id: 11,
//     title: "Smart TV",
//     description: "55 inch smart television with 4K display",
//     price: 450,
//     category: "Home Appliances",
//     thumbnail: "images/tv.jpg",
//     discountPercentage: 30,
//     stock: 5,
//     rating: 4.7,
//     images: ["images/tv1.jpg", "images/tv2.jpg"]
//   },
//     discount: 30
//   },
//   {
//     id: 12,
//     title: "Microwave",
//     description: "Digital microwave for everyday cooking",
//     price: 110,
//     category: "Home Appliances",
//     thumbnail: "images/microwave.jpg",
//     discountPercentage: 0,
//     stock: 5,
//     rating: 4.6,
//     images: ["images/microwave1.jpg", "images/microwave2.jpg"]
//   }
//     discount: 0
//   }
// ];

// getProducts():Product[]{
//   return this.products;
   
// }// Product[] نوع البيانات الي بدي ارجعها 
// //products اسم الاريي

// getProductById(id:number) : Product | undefined{
//  return this.products.find(p => p.id === id);
// }
}

