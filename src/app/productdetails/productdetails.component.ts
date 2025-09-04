import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-productdetails',
  imports: [RouterModule, CommonModule],
  templateUrl: './productdetails.component.html',
  styleUrl: './productdetails.component.css'
})
export class PRODUCTDETAILSComponent {
  productId: number | null = null;
  product: any = null;


  products=[
    {id:1, name: "Dell XPS 15", price: "₱40000",processor:"Intel Core i7, 12th Gen", memory: "16GB",storage:"1TB SSD",display:'15.6″ FHD 165Hz Gaming Display',os:"Windows 11 Home"},
    {id:2, name: "Lenovo ThinkPad X1 Carbon Gen 10", price: "30000",processor:"Intel Core i7, 12th Gen", memory: "16GB",storage:"512GB SSD",display:'14″ WUXGA (1920x1200)',os:"Windows 11 Pro"},
    {id:3, name: "ASUS ROG Zephyrus G14", price: "₱35000",processor:"AMD Ryzen 9 6900HS", memory: "32GB",storage:"1TB SSD",display:'14″ QHD, 120Hz refresh rate',os:"Windows 11 Home"},
    {id:4, name: "Microsoft Surface Laptop 5", price: "₱20000",processor:"Intel Core i5, 12th Gen", memory: "8GB",storage:"512GB SSD",display:'13.5″ PixelSense Touch Display',os:"Windows 11 Home"},
    {id:5, name: "Acer Predator Helios 300", price: "₱13000", processor:"Intel Core i7, 12th Gen", memory: "16GB",storage:"1TB SSD",display:'15.6″ FHD, 165Hz refresh rate',os:"Windows 11 Home"},
  ]

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.productId = Number(this.route.snapshot.paramMap.get('id'));
    this.product = this.products.find(p => p.id === this.productId);
  }
}




