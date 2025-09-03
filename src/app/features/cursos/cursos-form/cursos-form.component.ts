import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { CursosService } from '../services/cursos.service';
import { Curso } from '../../../shared/models/curso.model';

@Component({
  selector: 'app-cursos-form',
  templateUrl: './cursos-form.component.html',
  styleUrl: './cursos-form.component.scss',
})
export class CursosFormComponent implements OnInit {
  cursoForm!: FormGroup;
  loading = false;

  constructor(
    private formBuilder: FormBuilder,
    private cursosService: CursosService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.initForm();
  }

  initForm(): void {
    this.cursoForm = this.formBuilder.group({
      codigo: ['', [Validators.required, Validators.minLength(2)]],
      nome: ['', [Validators.required, Validators.minLength(2)]],
      descricao: ['', [Validators.required, Validators.minLength(10)]],
    });
  }

  onSubmit(): void {
    if (this.cursoForm.valid) {
      this.loading = true;
      const curso: Curso = this.cursoForm.value;

      this.cursosService.createCurso(curso).subscribe({
        next: (novoCurso) => {
          this.snackBar.open('Curso criado com sucesso!', 'Fechar', {
            duration: 3000,
            horizontalPosition: 'center',
            verticalPosition: 'top',
          });
          this.router.navigate(['/cursos']);
        },
        error: (error) => {
          console.error('Erro ao criar curso:', error);
          this.snackBar.open('Erro ao criar curso. Tente novamente.', 'Fechar', {
            duration: 5000,
            horizontalPosition: 'center',
            verticalPosition: 'top',
          });
          this.loading = false;
        }
      });
    } else {
      this.markFormGroupTouched();
    }
  }

  cancelar(): void {
    this.router.navigate(['/cursos']);
  }

  private markFormGroupTouched(): void {
    Object.keys(this.cursoForm.controls).forEach(key => {
      const control = this.cursoForm.get(key);
      control?.markAsTouched();
    });
  }

  getErrorMessage(fieldName: string): string {
    const field = this.cursoForm.get(fieldName);
    if (field?.hasError('required')) {
      return 'Este campo é obrigatório';
    }
    if (field?.hasError('minlength')) {
      const requiredLength = field.errors?.['minlength'].requiredLength;
      return `Mínimo de ${requiredLength} caracteres`;
    }
    return '';
  }
}
