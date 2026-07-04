import { ChangeDetectorRef, Component } from '@angular/core';
import {Card} from '../card/card';


@Component({
  selector: 'app-product',
  imports: [Card],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {

data: any[] = [
  {
  id: 1,
  title: "SYGA Women's Large capacity - Multi-Purpose Retro Wide-Band Tote Bag (Black)",
   description:"",
  image: "https://cdn.fcglcdn.com/brainbees/images/products/583x720/19855545a.webp"
},
{
  id: 2,
  title: "SYGA Women's Glossy Patent Leather Handbag Large Capacity Bag Suitable Gift for a festival, occasion, Birthday (Royal Blue)",
  image: "https://cdn.fcglcdn.com/brainbees/images/products/583x720/18301566a.webp",
  description: "SYGA Women's Glossy Patent Leather Handbag Large Capacity Bag Suitable Gift for a festival, occasion, Birthday (Royal Blue)"
},
{
  id: 3,
  title: "SYGA Women's Glossy Patent Leather Handbag Large Capacity Bag Suitable Gift for a festival, occasion, Birthday (Royal Blue)",
  image: "https://cdn.fcglcdn.com/brainbees/images/products/583x720/20548538a.webp",
  description: "SYGA Women's Glossy Patent Leather Handbag Large Capacity Bag Suitable Gift for a festival, occasion, Birthday (Royal Blue)"
}];
  
}

