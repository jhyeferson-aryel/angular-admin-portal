import { HttpClient } from '@angular/common/http';
import { Inject, Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { API_BASE_URL } from '../../../core/tokens/api-base-url.token';
import { Aluno } from '../../../shared/models/aluno.model';

@Injectable({ providedIn: 'root' })
export class AlunosService {
  constructor(
    private readonly httpClient: HttpClient,
    @Inject(API_BASE_URL) private readonly apiBaseUrl: string,
  ) {}

  readAlunos(): Observable<Aluno[]> {
    return this.httpClient.get<Aluno[]>(`${this.apiBaseUrl}/alunos`).pipe(catchError(err => throwError(() => err)));
  }

  createAluno(aluno: Aluno): Observable<Aluno> {
    return this.httpClient.post<Aluno>(`${this.apiBaseUrl}/alunos`, aluno).pipe(catchError(err => throwError(() => err)));
  }

  readAluno(alunoId: number): Observable<Aluno> {
    return this.httpClient.get<Aluno>(`${this.apiBaseUrl}/alunos/${alunoId}`).pipe(catchError(err => throwError(() => err)));
  }

  updateAluno(alunoId: number, aluno: Aluno): Observable<Aluno> {
    return this.httpClient.put<Aluno>(`${this.apiBaseUrl}/alunos/${alunoId}`, aluno).pipe(catchError(err => throwError(() => err)));
  }

  deleteAluno(alunoId: number): Observable<Aluno> {
    return this.httpClient.delete<Aluno>(`${this.apiBaseUrl}/alunos/${alunoId}`).pipe(catchError(err => throwError(() => err)));
  }

  readAlunoPorNome(nomeAluno: string): Observable<Aluno | Aluno[]> {
    return this.httpClient
      .get<Aluno | Aluno[]>(`${this.apiBaseUrl}/alunos/nome/${encodeURIComponent(nomeAluno)}`)
      .pipe(catchError(err => throwError(() => err)));
  }

  readAlunoPorEmail(emailAluno: string): Observable<Aluno> {
    return this.httpClient
      .get<Aluno>(`${this.apiBaseUrl}/alunos/email/${encodeURIComponent(emailAluno)}`)
      .pipe(catchError(err => throwError(() => err)));
  }
}


