import { Component, OnInit, signal } from '@angular/core';

@Component({
  selector: 'app-categories',
  standalone: false,
  templateUrl: './categories.html',
  styleUrl: './categories.css'
})

export class Categories implements OnInit {

  categories: string[] = [];

  isLoading = signal(true);

  ngOnInit(): void {

    setTimeout(() => {

      this.categories = [
        "Electronics",
        "Accessories"
      ];

      this.isLoading.set(false);
  
    }, 2000);

  }

}