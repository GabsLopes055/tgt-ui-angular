import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../environments/environment';
import { Permissao, Roles } from '../../../models/role.enum';
import { listarPaginacao } from '../../../models/rest.interface';

const URL = environment.BACKEND_API;

@Injectable({
  providedIn: 'root',
})
export class RoleService {
  constructor(private readonly http: HttpClient) {}

  listarRoles(params: listarPaginacao = {}): Observable<Roles> {
    return this.http.get<Roles>(`${URL}/users-permissions/roles`);
  }

  listarPermissaos(params: listarPaginacao = {}): Observable<Permissao> {
    return this.http.get<Permissao>(`${URL}/permissaos`);
  }
}
