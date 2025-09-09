import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../services/auth.service.ts.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  name = '';
  surname = '';
  email = '';
  password = '';
  confirmPassword = '';
  error = '';
  success = '';
  isLoading = false; // 🔄 Para mostrar el spinner

  constructor(private authService: AuthService, private router: Router) {}

  async onRegister() {
    this.error = '';
    this.success = '';
    this.isLoading = true;

    if (this.password !== this.confirmPassword) {
      this.error = 'Las contraseñas no coinciden';
      this.isLoading = false;
      return;
    }

    try {
      await this.authService.register(this.email, this.password, this.name, this.surname);
      this.success = 'Registro exitoso. Te enviamos un correo de verificación.';
      setTimeout(() => {
        this.router.navigate(['/']);
      }, 1500);
    } catch (err: any) {
      if (err.code === 'auth/email-already-in-use') {
        this.error = 'El correo ya está registrado.';
      } else {
        this.error = err.message || 'Error en el registro';
      }
    } finally {
      this.isLoading = false;
    }
  }
}
