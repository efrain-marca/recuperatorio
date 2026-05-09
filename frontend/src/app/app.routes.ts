import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { LoginComponent } from './login/login.component';
import { RegisterComponent } from './register/register.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { FormComponent } from './form/form.component';
import { ParticipantesComponent } from './participantes/participantes.component';
import { UsuariosComponent } from './usuarios/usuarios.component';
import { ReportesComponent } from './reportes/reportes.component';
import { GruposComponent } from './grupos/grupos.component';
import { PagosComponent } from './pagos/pagos.component';
import { RondasComponent } from './rondas/rondas.component';
import { DeudoresComponent } from './deudores/deudores.component';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
  },
  {
    path: 'login',
    component: LoginComponent,
  },
  {
    path: 'register',
    component: RegisterComponent,
  },
  {
    path: 'dashboard',
    component: DashboardComponent,
  },
  {
    path: 'form',
    component: FormComponent,
  },
  {
    path: 'participantes',
    component: ParticipantesComponent,
  },
  {
    path: 'usuarios',
    component: UsuariosComponent,
  },
  {
    path: 'reportes',
    component: ReportesComponent,
  },
  {
    path: 'grupos',
    component: GruposComponent,
  },
  {
    path: 'pagos',
    component: PagosComponent,
  },
  {
    path: 'rondas',
    component: RondasComponent,
  },
  {
    path: 'deudores',
    component: DeudoresComponent,
  },
];
