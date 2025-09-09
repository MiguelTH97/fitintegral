import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { EjerciciosService } from '../services/ejercicios.service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-ejercicios',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule, RouterModule],
  templateUrl: './ejercicios.component.html',
  styleUrls: ['./ejercicios.component.css']
})
export class EjerciciosComponent implements OnInit {
  private ejerciciosService = inject(EjerciciosService);

  ejercicios: any[] = [];
  grupoSeleccionado = 'piernas';
  ejercicioSeleccionado: any = null;

  grupos: string[] = ['piernas', 'pecho', 'espalda', 'hombros', 'brazos', 'abdomen'];

  ngOnInit() {
    const isBrowser = typeof window !== 'undefined' && typeof localStorage !== 'undefined';

    if (isBrowser) {
      const grupoGuardado = localStorage.getItem('grupoSeleccionado');
      if (grupoGuardado && this.grupos.includes(grupoGuardado)) {
        this.grupoSeleccionado = grupoGuardado;
      }
    }

    this.cargarEjercicios();
  }

  cargarEjercicios() {
    this.ejerciciosService.getEjerciciosPorGrupo(this.grupoSeleccionado).subscribe({
      next: (data) => {
        this.ejercicios = data;
        this.ejercicioSeleccionado = null; // Reiniciar selección al cambiar grupo
      },
      error: (err: any) => {
        console.error('Error al cargar ejercicios:', err);
      }
    });
  }

  onGrupoChange() {
    const isBrowser = typeof window !== 'undefined' && typeof localStorage !== 'undefined';

    if (isBrowser) {
      localStorage.setItem('grupoSeleccionado', this.grupoSeleccionado);
    }

    this.cargarEjercicios();
  }

  verDetalles(ejercicio: any) {
    this.ejercicioSeleccionado = this.ejercicioSeleccionado === ejercicio ? null : ejercicio;
  }
}
