import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Pago {
  id?: string;
  monto: number;
  fechaPago: string;
  participanteId: string;
  grupoId: string;
  participante?: { id: string; nombre: string; apellido: string };
  grupo?: { id: string; nombre: string };
}

@Injectable({
  providedIn: 'root',
})
export class PagosService {
  private readonly apiUrl = 'http://localhost:3000/pagos';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Pago[]> {
    return this.http.get<Pago[]>(this.apiUrl);
  }

  create(data: Pago): Observable<Pago> {
    return this.http.post<Pago>(this.apiUrl, data);
  }

  update(id: string, data: Pago): Observable<Pago> {
    return this.http.put<Pago>(`${this.apiUrl}/${id}`, data);
  }

  delete(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
