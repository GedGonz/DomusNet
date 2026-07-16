import { Routes } from '@angular/router';

import { AppLayoutComponent } from './shared/layout/app-layout/app-layout.component';
import { SignInComponent } from './pages/auth-pages/sign-in/sign-in.component';
import { ParametersGridComponent } from './pages/parameters/parameters-grid/parameters-grid.component';
import { ParametersFormComponent } from './pages/parameters/parameters-new/parameters-new.component';
import { AuthGuard } from '@core/auth/auth.guard';
import { ModulePlaceholderComponent } from './shared/pages/module-placeholder/module-placeholder.component';
import { TypeHomesGridComponent } from './pages/type-homes/type-homes-grid/type-homes-grid.component';
import { TypeHomesFormComponent } from './pages/type-homes/type-homes-form/type-homes-form.component';
import { ResidencesGridComponent } from './pages/residences/residences-grid/residences-grid.component';
import { ResidencesFormComponent } from './pages/residences/residences-form/residences-form.component';
import { PersonsGridComponent } from './pages/persons/persons-grid/persons-grid.component';
import { PersonsFormComponent } from './pages/persons/persons-form/persons-form.component';
import { HomesGridComponent } from './pages/homes/homes-grid/homes-grid.component';
import { HomesFormComponent } from './pages/homes/homes-form/homes-form.component';
import { VouchersGridComponent } from './pages/vouchers/vouchers-grid/vouchers-grid.component';
import { VouchersFormComponent } from './pages/vouchers/vouchers-form/vouchers-form.component';
import { AccountsReceivableGridComponent } from './pages/accounts-receivable/accounts-receivable-grid/accounts-receivable-grid.component';
import { AccountsReceivableFormComponent } from './pages/accounts-receivable/accounts-receivable-form/accounts-receivable-form.component';


export const routes: Routes = [
  {
    path: 'signin',
    component: SignInComponent,
    title: 'domusNet | Iniciar sesión',
  },
  {
    path: '',
    component: AppLayoutComponent,
    canActivate: [AuthGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        redirectTo: 'parameters',
      },
      {
        path: 'residences',
        component: ResidencesGridComponent,
        title: 'domusNet | Residencias',
      },
      {
        path: 'residences/new',
        component: ResidencesFormComponent,
        title: 'domusNet | Nueva residencia',
      },
      {
        path: 'residences/:id/edit',
        component: ResidencesFormComponent,
        title: 'domusNet | Editar residencia',
      },
      {
        path: 'type-homes',
        component: TypeHomesGridComponent,
        title: 'domusNet | Tipos de vivienda',
      },
      {
        path: 'type-homes/new',
        component: TypeHomesFormComponent,
        title: 'domusNet | Nuevo tipo de vivienda',
      },
      {
        path: 'type-homes/:id/edit',
        component: TypeHomesFormComponent,
        title: 'domusNet | Editar tipo de vivienda',
      },
      {
        path: 'homes',
        component: HomesGridComponent,
        title: 'domusNet | Viviendas',
      },
      {
        path: 'homes/new',
        component: HomesFormComponent,
        title: 'domusNet | Nueva vivienda',
      },
      {
        path: 'homes/:id/edit',
        component: HomesFormComponent,
        title: 'domusNet | Editar vivienda',
      },
      {
        path: 'persons',
        component: PersonsGridComponent,
        title: 'domusNet | Personas',
      },
      {
        path: 'persons/new',
        component: PersonsFormComponent,
        title: 'domusNet | Nueva persona',
      },
      {
        path: 'persons/:id/edit',
        component: PersonsFormComponent,
        title: 'domusNet | Editar persona',
      },
      {
        path: 'vouchers',
        component: VouchersGridComponent,
        title: 'domusNet | Comprobantes',
      },
      {
        path: 'vouchers/new',
        component: VouchersFormComponent,
        title: 'domusNet | Nuevo comprobante',
      },
      {
        path: 'vouchers/:id/edit',
        component: VouchersFormComponent,
        title: 'domusNet | Editar comprobante',
      },
      {
        path: 'accounts-receivable',
        component: AccountsReceivableGridComponent,
        title: 'domusNet | Cuentas por cobrar',
      },
      {
        path: 'accounts-receivable/new',
        component: AccountsReceivableFormComponent,
        title: 'domusNet | Nueva cuenta por cobrar',
      },
      {
        path: 'accounts-receivable/:id/edit',
        component: AccountsReceivableFormComponent,
        title: 'domusNet | Editar cuenta por cobrar',
      },
      {
        path: 'parameters',
        component: ParametersGridComponent,
        title: 'domusNet | Parámetros',
      },
      {
        path: 'parameters/new',
        component: ParametersFormComponent,
        title: 'domusNet | Nuevo parámetro',
      },
      {
        path: 'parameters/:id/edit',
        component: ParametersFormComponent,
        title: 'domusNet | Editar parámetro',
      },
    ],
  },
  {
    path: '**',
    redirectTo: 'parameters',
  },
];
