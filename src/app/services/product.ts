import {  Injectable } from '@angular/core';
import { Product } from '../models/product';
@Injectable({
  providedIn: 'root'
})
export class ProductService {
products: Product[] = [
  {
    id: 1,
    name: "HP Laptop",
    description: "Powerful laptop for work and study",
    price: 750,
    category: "Laptops",
    image: "images/hp.jpg",
    isAvailable: true,
    discount: 15
  },
  {
    id: 2,
    name: "Dell Laptop",
    description: "High performance laptop",
    price: 850,
    category: "Laptops",
    image: "images/dell.jpg",
    isAvailable: true,
    discount: 20
  },
  {
    id: 3,
    name: "Lenovo Laptop",
    description: "Lightweight laptop for everyday use",
    price: 550,
    category: "Laptops",
    image: "images/lenovo.jpg",
    isAvailable: false,
    discount: 0
  },
  {
    id: 4,
    name: "iPhone 16",
    description: "Smartphone with advanced camera",
    price: 900,
    category: "Smartphones",
    image: "images/iphone.jpg",
    isAvailable: true,
    discount: 10
  },
  {
    id: 5,
    name: "Samsung Galaxy",
    description: "Smartphone with high resolution display",
    price: 650,
    category: "Smartphones",
    image: "images/samsung.jpg",
    isAvailable: true,
    discount: 5
  },
  {
    id: 6,
    name: "Wireless Mouse",
    description: "Comfortable wireless mouse",
    price: 20,
    category: "Accessories",
    image: "images/mouse.jpg",
    isAvailable: true,
    discount: 0
  },
  {
    id: 7,
    name: "Mechanical Keyboard",
    description: "Mechanical keyboard with RGB lighting",
    price: 65,
    category: "Accessories",
    image: "images/keyboard.jpg",
    isAvailable: false,
    discount: 10
  },
  {
    id: 8,
    name: "Wireless Headphones",
    description: "Headphones with noise cancellation",
    price: 120,
    category: "Accessories",
    image: "images/headphones.jpg",
    isAvailable: true,
    discount: 25
  },
  {
    id: 9,
    name: "PlayStation 5",
    description: "Next generation gaming console",
    price: 500,
    category: "Gaming",
    image: "images/playstation.jpg",
    isAvailable: true,
    discount: 0
  },
  {
    id: 10,
    name: "Gaming Controller",
    description: "Wireless controller for gaming",
    price: 60,
    category: "Gaming",
    image: "images/controller.jpg",
    isAvailable: false,
    discount: 15
  },
  {
    id: 11,
    name: "Smart TV",
    description: "55 inch smart television with 4K display",
    price: 450,
    category: "Home Appliances",
    image: "images/tv.jpg",
    isAvailable: true,
    discount: 30
  },
  {
    id: 12,
    name: "Microwave",
    description: "Digital microwave for everyday cooking",
    price: 110,
    category: "Home Appliances",
    image: "images/microwave.jpg",
    isAvailable: true,
    discount: 0
  }
];

getProducts():Product[]{
  return this.products;
   
}// Product[] نوع البيانات الي بدي ارجعها 
//products اسم الاريي

getProductById(id:number) : Product | undefined{
 return this.products.find(p => p.id === id);
}
}

