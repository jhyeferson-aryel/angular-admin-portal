import { HttpClient } from '@angular/common/http';
import { Inject, Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { API_BASE_URL } from '../../../core/tokens/api-base-url.token';
import { Curso } from '../../../shared/models/curso.model';

@Injectable({ providedIn: 'root' })
export class CursosService {
  constructor(
    private readonly httpClient: HttpClient,
    @Inject(API_BASE_URL) private readonly apiBaseUrl: string,
  ) {}

  readCursos(): Observable<Curso[]> {
    return this.httpClient.get<Curso[]>(`${this.apiBaseUrl}/cursos`).pipe(catchError(err => throwError(() => err)));
  }

  createCurso(curso: Curso): Observable<Curso> {
    return this.httpClient.post<Curso>(`${this.apiBaseUrl}/cursos`, curso).pipe(catchError(err => throwError(() => err)));
  }

  updateCurso(codigoCurso: string, curso: Curso): Observable<Curso> {
    return this.httpClient
      .put<Curso>(`${this.apiBaseUrl}/cursos/${encodeURIComponent(codigoCurso)}`, curso)
      .pipe(catchError(err => throwError(() => err)));
  }

  readCursoPorCodigo(codigoCurso: string): Observable<Curso> {
    return this.httpClient
      .get<Curso>(`${this.apiBaseUrl}/cursos/${encodeURIComponent(codigoCurso)}`)
      .pipe(catchError(err => throwError(() => err)));
  }
}


