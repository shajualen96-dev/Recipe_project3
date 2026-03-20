import { Component } from '@angular/core';
import { Carousel } from "../carousel/carousel";
import { Carddetails } from '../carddetails/carddetails';

@Component({
  selector: 'app-home',
  imports: [Carousel,Carddetails],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}
