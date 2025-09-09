import { Component, OnInit, inject } from '@angular/core';
import { FlexibiladadService, EjercicioFlexibilidad } from '../services/flexibiladad.service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HttpClientJsonpModule } from '@angular/common/http';

@Component({
  selector: 'app-flexibilidad',
  standalone: true,
  imports: [CommonModule, HttpClientJsonpModule, RouterModule],
  templateUrl: './flexibilidad.component.html',
  styleUrl: './flexibilidad.component.css'
})
export class FlexibilidadComponent implements OnInit { 
  private flexibilidadService = inject (FlexibiladadService);
  flexibilidad: EjercicioFlexibilidad[] = [];

  ngOnInit(): void {
    this.flexibilidadService.obternerFlexibilidad().subscribe(data => {
      this.flexibilidad = Object.values(data).flat();
    });

  }

}
