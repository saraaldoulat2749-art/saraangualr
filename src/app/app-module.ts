import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Home } from './home/home';
import { Products } from './products/products';
import { Categories } from './categories/categories';
import { ProductDetails } from './product-details/product-details';
import { SpecialOffers } from './special-offers/special-offers';
import { NotFound } from './not-found/not-found';
import { FormsModule } from '@angular/forms';
import { provideHttpClient } from '@angular/common/http';
import { ShoppingCart } from './shopping-cart/shopping-cart';
import { Checkout } from './checkout/checkout';
import { OrderConfirmation } from './order-confirmation/order-confirmation';

@NgModule({
  declarations: [
    App,
    Home,
    Products,
    Categories,
    ProductDetails,
    SpecialOffers,
    NotFound,
    ShoppingCart,
    Checkout,
    OrderConfirmation,

  ],
  imports: [BrowserModule, AppRoutingModule , FormsModule],
  providers: [provideHttpClient(), provideBrowserGlobalErrorListeners(), provideClientHydration()],
  bootstrap: [App],
})
export class AppModule {}
