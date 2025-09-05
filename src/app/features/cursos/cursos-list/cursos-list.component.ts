import { Component, OnInit, ViewChild } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { CursosService } from '../services/cursos.service';
import { Curso } from '../../../shared/models/curso.model';
import { MatDialog } from '@angular/material/dialog';
import { CursosFormComponent } from '../cursos-form/cursos-form.component';

@Component({
  selector: 'app-cursos-list',
  templateUrl: './cursos-list.component.html',
  styleUrl: './cursos-list.component.scss',
})
export class CursosListComponent implements OnInit {
  displayedColumns: string[] = ['codigo', 'nome', 'descricao', 'acoes'];
  dataSource: MatTableDataSource<Curso> = new MatTableDataSource<Curso>([]);
  loading = false;

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(
    private cursosService: CursosService,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.loadCursos();
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  loadCursos(): void {
    this.loading = true;
    this.cursosService.readCursos().subscribe({
      next: (cursos) => {
        this.dataSource.data = cursos;
        this.loading = false;
      },
      error: (error) => {
        console.error('Erro ao carregar cursos:', error);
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

  novoCurso(): void {
    const dialogRef = this.dialog.open(CursosFormComponent, {
      width: '600px',
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.loadCursos();
      }
    });
  }

  editarCurso(curso: Curso): void {
    // Implementar quando tivermos o código do curso
    console.log('Editar curso:', curso);
  }

  excluirCurso(curso: Curso): void {
    // Implementar quando tivermos o código do curso
    console.log('Excluir curso:', curso);
  }
}

