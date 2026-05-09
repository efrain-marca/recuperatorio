import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface PagoResponse {
  id: string;
  monto: number;
  fechaPago: string;
  participanteId?: string;
  grupoId?: string;
  participante?: { id: string; nombre: string; apellido: string };
  grupo?: { id: string; nombre: string };
}

export interface PagoListResponse {
  data: PagoResponse[];
  total: number;
  page: number;
  limit: number;
  lastPage: number;
}

@Injectable({
  providedIn: 'root',
})
export class PagoService {
  private readonly apiUrl = 'http://localhost:3000/pagos';

  constructor(private http: HttpClient) {}

  getAll(page = 1, limit = 10, search = ''): Observable<PagoListResponse> {
    const params: Record<string, string> = {
      page: String(page),
      limit: String(limit),
    };
    if (search) {
      params['search'] = search;
    }
    return this.http.get<PagoListResponse>(this.apiUrl, { params });
  }

  create(pagoData: any): Observable<PagoResponse> {
    return this.http.post<PagoResponse>(this.apiUrl, pagoData);
  }

  update(id: string | number, pagoData: any): Observable<PagoResponse> {
    return this.http.put<PagoResponse>(`${this.apiUrl}/${id}`, pagoData);
  }

  delete(id: string | number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}