import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface ParticipanteResponse {
  id: string;
  grupoId?: string;
  userId?: string;
  nombre: string;
  apellido: string;
  email?: string;
  estado?: boolean | string;
}

export interface ParticipanteListResponse {
  data: ParticipanteResponse[];
  total: number;
  page: number;
  limit: number;
  lastPage: number;
}

@Injectable({
  providedIn: 'root',
})
export class ParticipanteService {
  private readonly apiUrl = 'http://localhost:3000/participantes';

  constructor(private http: HttpClient) {}

  getAll(page = 1, limit = 10, search = ''): Observable<ParticipanteListResponse> {
    const params: Record<string, string> = {
      page: String(page),
      limit: String(limit),
    };
    if (search) {
      params['search'] = search;
    }
    return this.http.get<ParticipanteListResponse>(this.apiUrl, { params });
  }

  create(participanteData: any): Observable<ParticipanteResponse> {
    return this.http.post<ParticipanteResponse>(this.apiUrl, participanteData);
  }

  update(id: string | number, participanteData: any): Observable<ParticipanteResponse> {
    return this.http.put<ParticipanteResponse>(`${this.apiUrl}/${id}`, participanteData);
  }

  delete(id: string | number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}