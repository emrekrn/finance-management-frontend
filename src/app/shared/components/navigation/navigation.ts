import { Component, inject } from '@angular/core';
import { SelectButton } from 'primeng/selectbutton';
import { FormsModule } from '@angular/forms';
import { ROUTES } from '../../enums';
import { MegaMenu } from 'primeng/megamenu';
import { MegaMenuItem } from 'primeng/api';
import { ActivatedRoute, RouterLink, RouterLinkActive } from '@angular/router';
import { StyleClass } from 'primeng/styleclass';

interface Route {
  label: string;
  routerLink: ROUTES;
}

@Component({
  selector: 'app-navigation',
  imports: [SelectButton, FormsModule, MegaMenu, RouterLink, RouterLinkActive, StyleClass],
  templateUrl: './navigation.html',
  styleUrl: './navigation.scss',
})
export class Navigation {
  private activatedRoute = inject(ActivatedRoute);

  constructor() {
    console.log(' route', this.activatedRoute);
  }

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
