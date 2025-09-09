import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tiposcuerpos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tiposcuerpos.page.html',
  styleUrls: ['./tiposcuerpos.page.css']
})
export class TiposcuerposPage {
  tabSeleccionado: string = 'ectomorfo';

  seleccionarTab(tab: string): void {
    this.tabSeleccionado = tab;
  }

  mostrarMasInfo(): void {
    alert('¡Gracias por consultar! Próximamente más contenido.');
  }
}
