import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AlunosService } from '../services/alunos.service';
import { Aluno } from '../../../shared/models/aluno.model';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-alunos-form',
  templateUrl: './alunos-form.component.html',
  styleUrl: './alunos-form.component.scss',
})
export class AlunosFormComponent implements OnInit {
  alunoForm!: FormGroup;
  loading = false;

  constructor(
    private formBuilder: FormBuilder,
    private alunosService: AlunosService,
    private snackBar: MatSnackBar,
    public dialogRef: MatDialogRef<AlunosFormComponent>,
    @Inject(MAT_DIALOG_DATA) public data: Aluno
  ) {}

  ngOnInit(): void {
    this.initForm();
  }

  initForm(): void {
    this.alunoForm = this.formBuilder.group({
      nome: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      telefone: ['', [Validators.required, Validators.minLength(10)]],
    });
  }

  onSubmit(): void {
    if (this.alunoForm.valid) {
      this.loading = true;
      const aluno: Aluno = this.alunoForm.value;

      this.alunosService.createAluno(aluno).subscribe({
        next: (novoAluno) => {
          this.snackBar.open('Aluno criado com sucesso!', 'Fechar', {
            duration: 3000,
            horizontalPosition: 'center',
            verticalPosition: 'top',
          });
          this.dialogRef.close(novoAluno);
        },
        error: (error) => {
          console.error('Erro ao criar aluno:', error);
          this.snackBar.open('Erro ao criar aluno. Tente novamente.', 'Fechar', {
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
    this.dialogRef.close();
  }

  private markFormGroupTouched(): void {
    Object.keys(this.alunoForm.controls).forEach(key => {
      const control = this.alunoForm.get(key);
      control?.markAsTouched();
    });
  }

  getErrorMessage(fieldName: string): string {
    const field = this.alunoForm.get(fieldName);
    if (field?.hasError('required')) {
      return 'Este campo é obrigatório';
    }
    if (field?.hasError('email')) {
      return 'Email inválido';
    }
    if (field?.hasError('minlength')) {
      const requiredLength = field.errors?.['minlength'].requiredLength;
      return `Mínimo de ${requiredLength} caracteres`;
    }
    return '';
  }
}

