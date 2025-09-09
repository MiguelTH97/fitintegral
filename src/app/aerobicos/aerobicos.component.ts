import { Component, OnInit, inject } from '@angular/core';
import { AerobicosService, EjercicioAerobico } from '../services/aerobicos.service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-aerobicos',
  standalone: true,
  imports: [CommonModule, HttpClientModule, RouterModule],
  templateUrl: './aerobicos.component.html',
  styleUrl: './aerobicos.component.css'
})
export class AerobicosComponent implements OnInit {
  private aerobicosService = inject(AerobicosService);
  aerobicos: EjercicioAerobico[] = [];

  ngOnInit(): void {
    this.aerobicosService.obtenerAerobicos().subscribe(data => {
      this.aerobicos = Object.values(data).flat(); // Convierte el objeto en array plano
    });
  }
}