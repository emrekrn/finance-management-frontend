import { Component } from '@angular/core';
import { SelectButton } from 'primeng/selectbutton';
import { FormsModule } from '@angular/forms';
import { ROUTES } from '../../enums';
import { MegaMenu } from 'primeng/megamenu';

interface Route {
  label: string;
  routerLink: ROUTES;
}

@Component({
  selector: 'app-navigation',
  imports: [SelectButton, FormsModule, MegaMenu],
  templateUrl: './navigation.html',
  styleUrl: './navigation.scss',
})
export class Navigation {
  routes: Route[] = [
    { label: 'Overview', routerLink: ROUTES.Overview },
    { label: 'Budgets', routerLink: ROUTES.Budgets },
    { label: 'Transactions', routerLink: ROUTES.Transactions },
    { label: 'Categories', routerLink: ROUTES.Categories },
  ];

  justifyOptions: any[] = [
    { icon: 'pi pi-align-left', justify: 'Left' },
    { icon: 'pi pi-align-right', justify: 'Right' },
    { icon: 'pi pi-align-center', justify: 'Center' },
    { icon: 'pi pi-align-justify', justify: 'Justify' },
  ];
}
