import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../services/auth.service.ts.service';
import { Firestore, doc, getDoc, setDoc } from '@angular/fire/firestore';
import { User } from '@angular/fire/auth';

@Component({
  selector: 'app-perfil',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './perfil.component.html',
  styleUrl: './perfil.component.css'
})
export class PerfilComponent implements OnInit {
  private authService = inject(AuthService);
  private firestore = inject(Firestore);

  user: User | null = null;
  perfil: any = {
    nombre: '',
    apellido: '',
    email: '',
    edad: null,
    altura: null,
    peso: null,
    sexo: 'masculino',
    actividad: 'sedentario',
    calorias: null
  };

  loading = true;
  editando = false;

  async ngOnInit() {
    this.authService.getUser().subscribe(async (authUser) => {
      this.user = authUser;
      if (this.user) {
        const docRef = doc(this.firestore, 'usuarios', this.user.uid);
        const docSnap = await getDoc(docRef);
        this.perfil = docSnap.exists() ? { ...this.perfil, ...docSnap.data() } : this.perfil;
      }
      this.loading = false;
    });
  }

  activarEdicion() {
    this.editando = true;
  }

  calcularCalorias() {
    const { peso, altura, edad, sexo, actividad } = this.perfil;

    if (!peso || !altura || !edad) {
      return null;
    }

    let tmb: number;
    if (sexo === 'masculino') {
      tmb = 10 * peso + 6.25 * altura - 5 * edad + 5;
    } else {
      tmb = 10 * peso + 6.25 * altura - 5 * edad - 161;
    }

    const factores: { [clave: string]: number } = {
      sedentario: 1.2,
      ligero: 1.375,
      moderado: 1.55,
      activo: 1.725,
      muy_activo: 1.9
    };

    const factorActividad = factores[actividad] || 1.2;
    return Math.round(tmb * factorActividad);
  }

  async guardarPerfil() {
    if (!this.user) return;
    this.perfil.calorias = this.calcularCalorias();
    const docRef = doc(this.firestore, 'usuarios', this.user.uid);
    await setDoc(docRef, this.perfil, { merge: true });
    this.editando = false;
  }
}
