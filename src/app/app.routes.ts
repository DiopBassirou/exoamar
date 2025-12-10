import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./login/login').then((m) => m.Login)
    },
    {
        path: 'accueil',
        loadComponent: () => import('./accueil/accueil').then((m) => m.Accueil)
    },
    {
        path: 'article',
        loadComponent: () => import('./article/article').then((m) => m.Article)
    },
    {
        path: 'detail-article/:idArticle',
        loadComponent: () => import('./detail-article/detail-article').then((m) => m.DetailArticle)
    },
    {
        path: 'calculatrice',
        loadComponent: () => import('./calculatrice/calculatrice').then((m) => m.Calculatrice)
    }
];
