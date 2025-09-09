import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface EjercicioAnaerobico {
  id: number;
  nombre: string;
  imagen: string;
  tipo: string;
  informacion: string;
  musculo: string;
  ejecucion: string;
  consejos: string;
}

@Injectable({
  providedIn: 'root'
})
export class AnaerobicosService {
  private baseUrl = 'http://localhost:3000/api/anaerobicos';

  constructor(private http: HttpClient) {}

  // Obtener todos los ejercicios aeróbicos
  obtenerAnaerobicos(): Observable<EjercicioAnaerobico[]> {
    return this.http.get<EjercicioAnaerobico[]>(this.baseUrl);
  }

  // Obtener un ejercicio específico por su ID
  obtenerPorId(id: number): Observable<EjercicioAnaerobico> {
    return this.http.get<EjercicioAnaerobico>(`${this.baseUrl}/detalle/${id}`);
  }
}

