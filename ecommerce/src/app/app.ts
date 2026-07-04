import { Component, signal } from '@angular/core';

import { Navbar } from "./navbar/navbar";
import { Footer } from "./footer/footer";
import { Carousel } from "./carousel/carousel";
import { Form } from "./form/form";
import { Contact } from './contact/contact';
import { Home } from './home/home';
import { RouterOutlet } from '@angular/router';
import { About } from './about/about';
import {Product} from './product/product';



@Component({
  selector: 'app-root',

  imports: [Navbar,  RouterOutlet,Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('ecommerce');
}
