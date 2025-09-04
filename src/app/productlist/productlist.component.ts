import { Component } from '@angular/core';
import { RouterOutlet, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-productlist',
  imports: [RouterOutlet, RouterModule, CommonModule],
  templateUrl: './productlist.component.html',
  styleUrl: './productlist.component.css'
})
export class PRODUCTLISTComponent {
  productList=[
    {id:1, name: "Laptop", price: "₱40000"},
    {id:2, name: "Smartphone", price: "₱25000"},
    {id:3, name: "Headphones", price: "₱3000"},
    {id:4, name: "Computer Keyboard", price: "₱2000"},
    {id:5, name: "Computer Mouse", price: "₱5000"},
  ]
}
