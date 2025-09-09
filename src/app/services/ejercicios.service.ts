import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class EjerciciosService {
  private apiUrl = 'http://localhost:3000/api/ejercicios';

  constructor(private http: HttpClient) {}

  getEjercicios(): Observable<any> {
    return this.http.get<any>(this.apiUrl);
  }

  getEjerciciosPorGrupo(grupo: string): Observable<any> {
  return this.http.get<any>(`${this.apiUrl}/${grupo}`);
}

  // Nuevo método
  getEjercicioPorId(id: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/detalle/${id}`);
  }
}
