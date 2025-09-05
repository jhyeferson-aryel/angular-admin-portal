import { Component, OnInit, ViewChild } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { AlunosService } from '../services/alunos.service';
import { Aluno } from '../../../shared/models/aluno.model';
import { MatDialog } from '@angular/material/dialog';
import { AlunosFormComponent } from '../alunos-form/alunos-form.component';

@Component({
  selector: 'app-alunos-list',
  templateUrl: './alunos-list.component.html',
  styleUrl: './alunos-list.component.scss',
})
export class AlunosListComponent implements OnInit {
  displayedColumns: string[] = ['nome', 'email', 'telefone', 'acoes'];
  dataSource: MatTableDataSource<Aluno> = new MatTableDataSource<Aluno>([]);
  loading = false;

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(
    private alunosService: AlunosService,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.loadAlunos();
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  loadAlunos(): void {
    this.loading = true;
    this.alunosService.readAlunos().subscribe({
      next: (alunos) => {
        this.dataSource.data = alunos;
        this.loading = false;
      },
      error: (error) => {
        console.error('Erro ao carregar alunos:', error);
        this.loading = false;
      }
    });
  }

  applyFilter(event: Event): void {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  novoAluno(): void {
    const dialogRef = this.dialog.open(AlunosFormComponent, {
      width: '600px',
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.loadAlunos();
      }
    });
  }

  editarAluno(aluno: Aluno): void {
    // Implementar quando tivermos o ID do aluno
    console.log('Editar aluno:', aluno);
  }

  excluirAluno(aluno: Aluno): void {
    // Implementar quando tivermos o ID do aluno
    console.log('Excluir aluno:', aluno);
  }
}

