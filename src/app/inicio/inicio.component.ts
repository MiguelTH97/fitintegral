import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { NgIf } from '@angular/common'; // ✅ Importa NgIf
import { AuthService } from '../services/auth.service.ts.service';

@Component({
  selector: 'app-inicio',
  standalone: true, // Asegúrate de que sea standalone si estás usando esta estructura
  imports: [NgIf],  // ✅ Agrega NgIf aquí
  templateUrl: './inicio.component.html',
  styleUrls: ['./inicio.component.css'],
  encapsulation: ViewEncapsulation.None
})
export class InicioComponent implements OnInit {

  user: any = null;

  constructor(private authService: AuthService) {}

  ngOnInit() {
    this.authService.getUser().subscribe((usuario) => {
      this.user = usuario;
    });
  }

}

