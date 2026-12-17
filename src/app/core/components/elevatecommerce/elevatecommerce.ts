import { Component } from '@angular/core';
import { Navbar } from '../../../shared/navbar/navbar';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-elevatecommerce',
  imports: [Navbar,RouterLink],
  templateUrl: './elevatecommerce.html',
  styleUrl: './elevatecommerce.css',
})
export class Elevatecommerce {
  elevateStack = ["Angular 22","Typescript","SSR","Signals","Tailwind CSS","Flowbite (UI components)"];
  elevateFocus = [{
    label:'State with Signals',
    content:'Cart and wishlist state, including adding, updating and removing items.'
  },
{
  label:'First time with SSR',
  content:'Learned how cookies work and how to access them on the server.'
},
{
  label:'Performance and errors',
  content:'Lazy loading and @defer, plus an error interceptor that shows failures as toastr notifications.'
}]
}
