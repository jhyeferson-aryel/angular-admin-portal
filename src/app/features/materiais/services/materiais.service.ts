import { HttpClient } from '@angular/common/http';
import { Inject, Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { API_BASE_URL } from '../../../core/tokens/api-base-url.token';
import { Matricula } from '../../../shared/models/matricula.model';

@Injectable({ providedIn: 'root' })
export class MateriaisService {
  constructor(
    private readonly httpClient: HttpClient,
    @Inject(API_BASE_URL) private readonly apiBaseUrl: string,
  ) {}

  // Mapeando endpoints de matrículas conforme o OpenAPI recebido
  createMatricula(payload: Matricula): Observable<Matricula> {
    return this.httpClient.post<Matricula>(`${this.apiBaseUrl}/matriculas`, payload).pipe(catchError(err => throwError(() => err)));
  }

  readMatriculasPorNomeAluno(nomeAluno: string): Observable<Record<string, string | string[]>> {
    return this.httpClient
      .get<Record<string, string | string[]>>(`${this.apiBaseUrl}/matriculas/aluno/${encodeURIComponent(nomeAluno)}`)
      .pipe(catchError(err => throwError(() => err)));
  }

  readAlunosMatriculadosPorCodigoCurso(codigoCurso: string): Observable<Record<string, string | string[]>> {
    return this.httpClient
      .get<Record<string, string | string[]>>(`${this.apiBaseUrl}/matriculas/curso/${encodeURIComponent(codigoCurso)}`)
      .pipe(catchError(err => throwError(() => err)));
  }
}


