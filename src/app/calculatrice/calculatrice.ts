import { CommonModule } from '@angular/common';
import { Component, NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Navbar } from "../navbar/navbar";

@Component({
  selector: 'app-calculatrice',
  imports: [FormsModule, Navbar],
  templateUrl: './calculatrice.html',
  styleUrl: './calculatrice.css',
})
export class Calculatrice {
 a:number=0
 b:number=0
 operateur?:string
 c:number=4;
 calculer(){
  switch(this.operateur){
    case "+":
      return this.a+this.b
    case "-":
      return this.a-this.b
    case "*":
      return this.a*this.b
    case "/":
      return this.a/this.b
    default:
      return 0
  }
 }
}
