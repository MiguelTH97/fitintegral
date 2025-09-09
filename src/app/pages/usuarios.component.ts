import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FirestoreService } from '../services/firestore.service';
import { Observable } from 'rxjs';

interface Usuario {
  id?: string;
  nombre: string;
  edad: number;
}

@Component({
  selector: 'app-usuarios',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './usuarios.component.html'
})
export class UsuariosComponent implements OnInit {
  private firestoreService = inject(FirestoreService);
  usuarios$!: Observable<Usuario[]>;

  ngOnInit() {
    this.usuarios$ = this.firestoreService.getCollectionData<Usuario>('usuarios');
  }
}
