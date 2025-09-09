import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AnaerobicosService, EjercicioAnaerobico } from '../services/anaerobicos.service';

@Component({
  selector: 'app-detalles-anaerobicos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './detalles-anaerobicos.component.html',
  styleUrl: './detalles-anaerobicos.component.css'
})
export class DetallesAnaerobicosComponent implements OnInit {
  ejercicio: EjercicioAnaerobico | null = null;

  constructor(
      private route: ActivatedRoute,
      private anaerobicosService: AnaerobicosService
    ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.anaerobicosService.obtenerPorId(+id).subscribe({
        next: (ejercicio) => this.ejercicio = ejercicio,
        error: (err) => console.error('Error cargando ejercicio:', err)
      });
    }
  }

}
