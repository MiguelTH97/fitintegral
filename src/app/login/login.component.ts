import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../services/auth.service.ts.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  email = '';
  password = '';
  rememberMe = false;
  error = '';

  // Variables para modal recuperación de contraseña
  recuperarContrasenaVisible = false;
  emailRecuperacion = '';
  mensajeRecuperacion = '';

  constructor(private authService: AuthService, private router: Router) {}

  async onLogin() {
    this.error = '';
    try {
      await this.authService.login(this.email, this.password);
      this.router.navigate(['/']);
    } catch (err: any) {
      this.error = err.message || 'Login failed';
    }
  }

  async loginWithGoogle() {
    this.error = '';
    try {
      await this.authService.loginWithGoogle();
      this.router.navigate(['/']);
    } catch (err: any) {
      this.error = err.message || 'Error al iniciar sesión con Google';
    }
  }

  async enviarCorreoRecuperacion() {
  this.mensajeRecuperacion = '';
  try {
    const existe = await this.authService.existeCorreo(this.emailRecuperacion);
    if (!existe) {
      this.mensajeRecuperacion = 'El correo no está registrado.';
      return;
    }
    await this.authService.resetPassword(this.emailRecuperacion);
    this.mensajeRecuperacion = 'Correo de recuperación enviado. Revisa tu bandeja de entrada.';
  } catch (error: any) {
    this.mensajeRecuperacion = 'Error: ' + (error.message || error);
  }
}


  mostrarRecuperarContrasena(event: Event) {
    event.preventDefault();
    this.recuperarContrasenaVisible = true;
    this.mensajeRecuperacion = '';
    this.emailRecuperacion = '';
  }

  cerrarModalRecuperacion() {
    this.recuperarContrasenaVisible = false;
    this.mensajeRecuperacion = '';
    this.emailRecuperacion = '';
  }

  async enviarCorreoRecuperacionn() {
    this.mensajeRecuperacion = '';
    try {
      await this.authService.resetPassword(this.emailRecuperacion);
      this.mensajeRecuperacion = 'Correo de recuperación enviado. Revisa tu bandeja de entrada.';
    } catch (error: any) {
      this.mensajeRecuperacion = 'Error: ' + (error.message || error);
    }
  }
}
