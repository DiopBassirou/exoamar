import { Component, inject } from '@angular/core';
import { Navbar } from "../navbar/navbar";
import { InterfaceArticle } from '../interface-article';
import { ServiceArticle } from '../service-article';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-accueil',
  imports: [Navbar, RouterLink],
  templateUrl: './accueil.html',
  styleUrl: './accueil.css',
})
export  class Accueil {
  articles =inject(ServiceArticle).articles;
  onDetail(idArticle:number) {
}

}
