import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Home } from './home/home';
import { Categories } from './categories/categories';
import { NotFound } from './not-found/not-found';
import { ProductListComponent } from './product-list-component/product-list-component';
import { ProductDetailsComponent } from './product-details-component/product-details-component';
import { AddProduct } from './add-product/add-product';
const routes: Routes = [
  { path: '', component: Home },

  { path: 'home', component: Home },

  { path: 'products', component: ProductListComponent },

  { path: 'categories', component: Categories },

  { path: 'products/:id', component: ProductDetailsComponent },
  
  { path: 'add-product', component: AddProduct },

  { path: '**', component: NotFound }

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
