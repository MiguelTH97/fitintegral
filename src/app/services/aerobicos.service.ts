import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface EjercicioAerobico {
  id: number;
  nombre: string;
  imagen: string;
  tipo: string;
  informacion: string;
  posicion: string;
  ejecucion: string;
  consejos: string;
}


@Injectable({
  providedIn: 'root'
})
export class AerobicosService {
  private baseUrl = 'http://localhost:3000/api/aerobicos';

  constructor(private http: HttpClient) {}

  // Obtener todos los ejercicios aeróbicos
  obtenerAerobicos(): Observable<EjercicioAerobico[]> {
    return this.http.get<EjercicioAerobico[]>(this.baseUrl);
  }

  // Obtener un ejercicio específico por su ID
  obtenerPorId(id: number): Observable<EjercicioAerobico> {
    return this.http.get<EjercicioAerobico>(`${this.baseUrl}/detalle/${id}`);
  }
}
