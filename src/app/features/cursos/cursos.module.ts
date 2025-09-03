import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { SharedModule } from '../../shared/shared.module';
import { CursosListComponent } from './cursos-list/cursos-list.component';
import { CursosFormComponent } from './cursos-form/cursos-form.component';

const routes: Routes = [
  { path: '', component: CursosListComponent },
  { path: 'novo', component: CursosFormComponent },
];

@NgModule({
  imports: [SharedModule, ReactiveFormsModule, RouterModule.forChild(routes)],
  declarations: [CursosListComponent, CursosFormComponent],
})
export class CursosModule {}


