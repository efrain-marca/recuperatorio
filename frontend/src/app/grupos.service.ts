import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Grupo {
  id?: string;
  nombre: string;
  descripcion?: string;
  montoaporte: number;
  cantidadpersonas: number;
  fechainicio: string;
  fechafin: string;
  estado?: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class GruposService {
  private readonly apiUrl = 'http://localhost:3000/grupos';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Grupo[]> {
    return this.http.get<Grupo[]>(this.apiUrl);
  }

  create(data: Grupo): Observable<Grupo> {
    return this.http.post<Grupo>(this.apiUrl, data);
  }

  update(id: string, data: Grupo): Observable<Grupo> {
    return this.http.put<Grupo>(`${this.apiUrl}/${id}`, data);
  }

  delete(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
