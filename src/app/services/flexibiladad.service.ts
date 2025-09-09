import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface EjercicioFlexibilidad {
  id: number;
  nombre: string;
  imagen: string;
  tipo: string;
  informacion: string;
  musculo: string;
  posicion: string;
}

@Injectable({
  providedIn: 'root'
})
export class FlexibiladadService {
  private baseUrl = 'http://localhost:3000/api/flexibilidad'

  constructor(private http: HttpClient) {}

  // obtener datos 
  obternerFlexibilidad(): Observable<EjercicioFlexibilidad[]> {
    return this.http.get<EjercicioFlexibilidad[]>(this.baseUrl)
  }

   // Obtener un ejercicio específico por su ID
   obtenerPorId(id: number): Observable<EjercicioFlexibilidad> {
     return this.http.get<EjercicioFlexibilidad>(`${this.baseUrl}/detalle/${id}`);
   }
 }
 