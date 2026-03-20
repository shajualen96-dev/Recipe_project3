import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Product } from './product/product';
import { Contact } from './contact/contact';
import { Carddetails } from './carddetails/carddetails';

export const routes: Routes = [
     {path: '', component: Home},
    {path: 'products', component: Product},
    {path: 'carddetails/:id', component: Carddetails},
     {path: 'contact', component: Contact}
];
