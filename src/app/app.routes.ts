import { Routes } from '@angular/router';
import { ROUTES } from './shared/enums';
import { HomePage } from './pages/home-page/home-page';
import { BudgetOverview } from './pages/budget-overview/budget-overview';
import { authGuard } from './auth/auth-guard';
import { Login } from './pages/login/login';

export const routes: Routes = [
  {
    path: ROUTES.Login,
    component: Login,
  },
  {
    path: '',
    canActivateChild: [authGuard],
    children: [
      { path: ROUTES.Home, component: HomePage },
      { path: ROUTES.BudgetOverview, component: BudgetOverview },
      { path: '**', redirectTo: ROUTES.Home },
    ],
  },
];
