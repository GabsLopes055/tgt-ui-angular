import { Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { responsavelAlunoRequest, responsavelAlunoResponse } from '../../../models/responsavel-aluno.interface';
import { Observable } from 'rxjs';
const URL_BASE = environment.BACKEND_API_V2 + '/responsavel-alunos'
@Injectable({
  providedIn: 'root'
})
export class ResponsavelAlunoService {

  constructor(
    private http: HttpClient
  ) { }

  salvarResponsavelAluno(request: any) : Observable<responsavelAlunoResponse> {
    return this.http.post<responsavelAlunoResponse>(`${URL_BASE}`, request);
  }
}
