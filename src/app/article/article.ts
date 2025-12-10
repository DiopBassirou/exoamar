import { Component, inject } from '@angular/core';
import { Navbar } from "../navbar/navbar";
import { ServiceArticle } from '../service-article';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-article',
  imports: [Navbar,RouterLink],
  templateUrl: './article.html',
  styleUrl: './article.css',
})
export class Article {
articles=inject(ServiceArticle).articles;
}
