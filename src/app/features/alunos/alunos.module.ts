import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { SharedModule } from '../../shared/shared.module';
import { AlunosListComponent } from './alunos-list/alunos-list.component';
import { AlunosFormComponent } from './alunos-form/alunos-form.component';

const routes: Routes = [
  { path: '', component: AlunosListComponent },
  { path: 'novo', component: AlunosFormComponent },
];

@NgModule({
  imports: [SharedModule, ReactiveFormsModule, RouterModule.forChild(routes)],
  declarations: [AlunosListComponent, AlunosFormComponent],
})
export class AlunosModule {}


