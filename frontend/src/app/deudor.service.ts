import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface DeudorResponse {
  id: string;
  participanteId: string;
  rondaId: string;
  montoDeuda: number;
  fechaDeuda: string;
  estado: string;
}

export interface DeudorListResponse {
  data: DeudorResponse[];
  total: number;
  page: number;
  limit: number;
  lastPage: number;
}

@Injectable({
  providedIn: 'root',
})
export class DeudorService {
  private readonly apiUrl = 'http://localhost:3000/deudores';

  constructor(private http: HttpClient) {}

  getAll(page = 1, limit = 10, search = ''): Observable<DeudorListResponse> {
    const params: Record<string, string> = {
      page: String(page),
      limit: String(limit),
    };
    if (search) {
      params['search'] = search;
    }
    return this.http.get<DeudorListResponse>(this.apiUrl, { params });
  }

  create(deudorData: any): Observable<DeudorResponse> {
    return this.http.post<DeudorResponse>(this.apiUrl, deudorData);
  }

  update(id: string | number, deudorData: any): Observable<DeudorResponse> {
    return this.http.put<DeudorResponse>(`${this.apiUrl}/${id}`, deudorData);
  }

  delete(id: string | number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}