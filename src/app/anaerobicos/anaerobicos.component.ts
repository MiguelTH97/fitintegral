import { Component, OnInit, inject } from '@angular/core';
import { AnaerobicosService, EjercicioAnaerobico } from '../services/anaerobicos.service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-anaerobicos',
  standalone: true,
  imports: [CommonModule, HttpClientModule, RouterModule],
  templateUrl: './anaerobicos.component.html',
  styleUrl: './anaerobicos.component.css'
})
export class AnaerobicosComponent implements OnInit {
  private anaerobicosService = inject(AnaerobicosService);
  anaerobicos: EjercicioAnaerobico[] = [];

  ngOnInit(): void {
    this.anaerobicosService.obtenerAnaerobicos().subscribe(data => {
      this.anaerobicos = Object.values(data).flat(); // Convierte el objeto en array plano
    });
  }
}
