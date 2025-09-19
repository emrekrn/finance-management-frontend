import { Routes } from '@angular/router';
import { ROUTES } from './shared/enums';
import { BudgetOverview } from './pages/budget-overview/budget-overview';
import { authGuard } from './auth/auth-guard';
import { Login } from './pages/login/login';
import { Overview } from './pages/overview/overview';
import { TransactionOverview } from './pages/transaction-overview/transaction-overview';
import { CategoryOverview } from './pages/category-overview/category-overview';

export const routes: Routes = [
  {
    path: ROUTES.Login,
    component: Login,
  },
  {
    path: '',
    canActivateChild: [authGuard],
    children: [
      { path: ROUTES.Overview, component: Overview },
      { path: ROUTES.Budgets, component: BudgetOverview },
      { path: ROUTES.Transactions, component: TransactionOverview },
      { path: ROUTES.Categories, component: CategoryOverview },
      { path: '**', redirectTo: ROUTES.Overview },
    ],
  },
];
