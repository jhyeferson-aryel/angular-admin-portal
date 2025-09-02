import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LayoutComponent } from './layout/layout.component';

const routes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    children: [
      {
        path: 'alunos',
        loadChildren: () => import('./features/alunos/alunos.module').then(m => m.AlunosModule),
      },
      {
        path: 'cursos',
        loadChildren: () => import('./features/cursos/cursos.module').then(m => m.CursosModule),
      },
      {
        path: 'materiais',
        loadChildren: () => import('./features/materiais/materiais.module').then(m => m.MateriaisModule),
      },
      { path: '', pathMatch: 'full', redirectTo: 'alunos' },
      { path: '**', redirectTo: 'alunos' },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
