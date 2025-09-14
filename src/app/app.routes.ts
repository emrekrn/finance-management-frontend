import { Routes } from '@angular/router';
import { ROUTES } from './shared/enums';
import { HomePage } from './pages/home-page/home-page';
import { BudgetOverview } from './pages/budget-overview/budget-overview';

export const routes: Routes = [
  { path: '', redirectTo: ROUTES.Home, pathMatch: 'full' },
  { path: ROUTES.Home, component: HomePage },
  { path: ROUTES.BudgetOverview, component: BudgetOverview },
  { path: '**', redirectTo: ROUTES.Home },
];
