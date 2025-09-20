import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ROUTES } from '../../enums';
import { MegaMenu } from 'primeng/megamenu';
import { MegaMenuItem } from 'primeng/api';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { StyleClass } from 'primeng/styleclass';

interface Route {
  label: string;
  routerLink: ROUTES;
}

@Component({
  selector: 'app-navigation',
  imports: [FormsModule, MegaMenu, RouterLink, RouterLinkActive, StyleClass],
  templateUrl: './navigation.html',
  styleUrl: './navigation.scss',
})
export class Navigation {
  routes: MegaMenuItem[] = [
    { label: 'Overview', routerLink: ROUTES.Overview },
    { label: 'Budgets', routerLink: ROUTES.Budgets },
    { label: 'Transactions', routerLink: ROUTES.Transactions },
    { label: 'Categories', routerLink: ROUTES.Categories },
  ];

  megaMenuDt = {
    borderRadius: '2rem',
  };
}
