import { Component } from '@angular/core';
import { ApiService } from '../api-service';
import { ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
@Component({
  selector: 'app-carddetails',
  imports: [],
  templateUrl: './carddetails.html',
  styleUrl: './carddetails.css',
})
export class Carddetails {
  product: any;
  id:number=0;
  constructor(private api:ApiService,private cdr:ChangeDetectorRef,private router:ActivatedRoute){}

    ngOnInit(){
      this.id = this.router.snapshot.params['id'];
      
      this.api.getProductsById(this.id).subscribe((data:any)=>{
        this.product = data;
        this.cdr.detectChanges();
      })
    }
  }
  
