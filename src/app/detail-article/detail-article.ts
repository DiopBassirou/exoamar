import { Component, inject } from '@angular/core';
import { ServiceArticle } from '../service-article';
import { ActivatedRoute } from '@angular/router';
import { Navbar } from "../navbar/navbar";

@Component({
  selector: 'app-detail-article',
  imports: [Navbar],
  templateUrl: './detail-article.html',
  styleUrl: './detail-article.css',
})
export class DetailArticle {
  route=inject(ActivatedRoute);
  id=Number(this.route.snapshot.paramMap.get('idArticle'));
 article =inject(ServiceArticle).articles[this.id];
}
