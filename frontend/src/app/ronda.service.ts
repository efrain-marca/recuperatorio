import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface RondaResponse {
  id: string;
  ronda: string;
  fechaRonda: string;
  montoTotal: number;
  participante?: { id: string; nombre: string; apellido: string };
}

export interface RondaListResponse {
  data: RondaResponse[];
  total: number;
  page: number;
  limit: number;
  lastPage: number;
}

@Injectable({
  providedIn: 'root',
})
export class RondaService {
  private readonly apiUrl = 'http://localhost:3000/rondas';

  constructor(private http: HttpClient) {}

  getAll(page = 1, limit = 10, search = ''): Observable<RondaListResponse> {
    const params: Record<string, string> = {
      page: String(page),
      limit: String(limit),
    };
    if (search) {
      params['search'] = search;
    }
    return this.http.get<RondaListResponse>(this.apiUrl, { params });
  }

  create(rondaData: any): Observable<RondaResponse> {
    return this.http.post<RondaResponse>(this.apiUrl, rondaData);
  }

  update(id: string | number, rondaData: any): Observable<RondaResponse> {
    return this.http.put<RondaResponse>(`${this.apiUrl}/${id}`, rondaData);
  }

  delete(id: string | number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}