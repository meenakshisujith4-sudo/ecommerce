import { Component } from '@angular/core';
import { Carousel } from '../carousel/carousel';
import { Footer } from '../footer/footer';
import { Navbar } from '../navbar/navbar';
import { Form } from '../form/form';

@Component({
  selector: 'app-home',
 
  imports : [ Carousel],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}
