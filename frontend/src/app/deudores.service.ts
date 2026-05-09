import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Deudor {
  id?: string;
  montoDeuda: number;
  participanteId: string;
  grupoId: string;
  participante?: { id: string; nombre: string; apellido: string };
  grupo?: { id: string; nombre: string };
}

@Injectable({
  providedIn: 'root',
})
export class DeudoresService {
  private readonly apiUrl = 'http://localhost:3000/deudores';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Deudor[]> {
    return this.http.get<Deudor[]>(this.apiUrl);
  }

  create(data: Deudor): Observable<Deudor> {
    return this.http.post<Deudor>(this.apiUrl, data);
  }

  update(id: string, data: Deudor): Observable<Deudor> {
    return this.http.put<Deudor>(`${this.apiUrl}/${id}`, data);
  }

  delete(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
