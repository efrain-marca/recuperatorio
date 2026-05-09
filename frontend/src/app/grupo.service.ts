import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface GrupoResponse {
  id: string;
  nombre: string;
  cantidadParticipantes: number;
  montoAporte: number;
  fechaInicio: string;
  fechaFin: string;
  estado: string;
}

export interface GrupoListResponse {
  data: GrupoResponse[];
  total: number;
  page: number;
  limit: number;
  lastPage: number;
}

@Injectable({
  providedIn: 'root',
})
export class GrupoService {
  private readonly apiUrl = 'http://localhost:3000/grupos';

  constructor(private http: HttpClient) {}

  getAll(page = 1, limit = 10, search = ''): Observable<GrupoListResponse> {
    const params: Record<string, string> = {
      page: String(page),
      limit: String(limit),
    };
    if (search) {
      params['search'] = search;
    }
    return this.http.get<GrupoListResponse>(this.apiUrl, { params });
  }

  create(grupoData: any): Observable<GrupoResponse> {
    return this.http.post<GrupoResponse>(this.apiUrl, grupoData);
  }

  update(id: string | number, grupoData: any): Observable<GrupoResponse> {
    return this.http.put<GrupoResponse>(`${this.apiUrl}/${id}`, grupoData);
  }

  delete(id: string | number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  addParticipant(grupoId: string | number, participanteId: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/${grupoId}/participantes`, { participanteId });
  }
}