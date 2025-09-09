import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { EjerciciosService } from '../services/ejercicios.service';
import { CommonModule } from '@angular/common';  // Importar CommonModule si es standalone

@Component({
  selector: 'app-detalles-component',
  standalone: true,  // Si es un componente standalone
  imports: [CommonModule],  // Asegúrate de incluir CommonModule
  templateUrl: './detalles-component.component.html',
  styleUrls: ['./detalles-component.component.css']
})
export class DetallesComponent implements OnInit {
  ejercicioId: string | null = null;  // Variable para guardar el id del ejercicio
  ejercicio: Ejercicio | null = null;  // Variable para guardar los datos del ejercicio, ahora con tipo 'Ejercicio'

  constructor(
    private route: ActivatedRoute,
    private ejerciciosService: EjerciciosService
  ) {}

  ngOnInit(): void {
    // Obtener el id del ejercicio desde la URL
    this.ejercicioId = this.route.snapshot.paramMap.get('id');

    // Si se encontró un id, hacer la llamada a la API para obtener los detalles del ejercicio
    if (this.ejercicioId) {
      this.ejerciciosService.getEjercicioPorId(this.ejercicioId).subscribe(
        (data: Ejercicio) => {  // Tipar el parámetro 'data' con 'Ejercicio'
          this.ejercicio = data;
        },
        (error) => {
          console.error('Error al cargar el ejercicio:', error);
        }
      );
    }
  }
}

interface Ejercicio {
  id: number;
  nombre: string;
  tipo: string;
  imagen?: string;
  musculo?: string;
  informacion?: string;
  posicion?: string;
  ejecucion?: string;
  consejos?: string;
}
