import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FlexibiladadService, EjercicioFlexibilidad } from '../services/flexibiladad.service';

@Component({
  selector: 'app-detallesflexibilidad',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './detallesflexibilidad.component.html',
  styleUrl: './detallesflexibilidad.component.css'
})
export class DetallesflexibilidadComponent implements OnInit {
  ejercicio: EjercicioFlexibilidad | null = null;

  constructor(
    private route: ActivatedRoute,
    private flexibilidadService: FlexibiladadService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.flexibilidadService.obtenerPorId(+id).subscribe({
        next: (ejercicio) => this.ejercicio = ejercicio,
        error: (err) => console.error('Error cargando ejercicio:', err)
      });
    }
  }

}
