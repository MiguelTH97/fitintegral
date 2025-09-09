// src/app/detalles-aerobicos/detalles-aerobicos.component.ts
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AerobicosService, EjercicioAerobico } from '../services/aerobicos.service';

@Component({
  selector: 'app-detalles-aerobicos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './detalles-aerobicos.component.html',
  styleUrls: ['./detalles-aerobicos.component.css']
})
export class DetallesAerobicosComponent implements OnInit {
  ejercicio: EjercicioAerobico | null = null;

  constructor(
    private route: ActivatedRoute,
    private aerobicosService: AerobicosService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.aerobicosService.obtenerPorId(+id).subscribe({
        next: (ejercicio) => this.ejercicio = ejercicio,
        error: (err) => console.error('Error cargando ejercicio:', err)
      });
    }
  }
}

interface EjercicioAnaerobico {
  id: number;
  nombre: string;
  tipo: string;
  imagen?: string;
  musculo: string;
  informacion?: string;
  posicion?: string;
  ejecucion?: string;
  consejos?: string;
}


