import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Ronda {
  id?: string;
  ronda: string;
  fechaRonda: string;
  montoTotal: number;
  participanteId: string;
  participante?: { id: string; nombre: string; apellido: string };
}

@Injectable({
  providedIn: 'root',
})
export class RondasService {
  private readonly apiUrl = 'http://localhost:3000/rondas';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Ronda[]> {
    return this.http.get<Ronda[]>(this.apiUrl);
  }

  create(data: Ronda): Observable<Ronda> {
    return this.http.post<Ronda>(this.apiUrl, data);
  }

  update(id: string, data: Ronda): Observable<Ronda> {
    return this.http.put<Ronda>(`${this.apiUrl}/${id}`, data);
  }

  delete(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
