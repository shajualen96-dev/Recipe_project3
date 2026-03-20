import { ChangeDetectorRef, Component, Input } from '@angular/core';
import { ApiService } from '../api-service';
import { Product } from '../product/product';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-card',
  imports: [RouterLink],
  templateUrl: './card.html',
  styleUrl: './card.css',
})
export class Card {
  @Input() item: any;

   
}

