
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import {
  IonContent,
  IonItem,
  IonInput,
  IonButton
} from '@ionic/angular';

import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-registro',
  templateUrl: './registro.page.html',
  styleUrls: ['./registro.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    IonContent,
    IonItem,
    IonInput,
    IonButton
  ]
})
export class RegistroPage {

  private authService = inject(AuthService);
  private router = inject(Router);

  usuario = {
    username: '',
    first_name: '',
    last_name: '',
    email: '',
    password: '',
    role: 'student'
  };

  cargando = false;
  error = '';

  registrar() {
    if (
      !this.usuario.username ||
      !this.usuario.first_name ||
      !this.usuario.last_name ||
      !this.usuario.email ||
      !this.usuario.password
    ) {
      this.error = 'Completa todos los campos.';
      return;
    }

    if (this.usuario.password.length < 6) {
      this.error = 'La contraseña debe tener mínimo 6 caracteres.';
      return;
    }

    this.cargando = true;
    this.error = '';

    this.authService.registrarUsuario(this.usuario).subscribe({
      next: (respuesta) => {
        localStorage.setItem('token', respuesta.token);
        localStorage.setItem('usuario', JSON.stringify(respuesta.user));

        this.cargando = false;
        this.router.navigate(['/inicio']);
      },
      error: (err) => {
        this.cargando = false;
        this.error =
          err.error?.username?.[0] ||
          err.error?.email?.[0] ||
          err.error?.password?.[0] ||
          err.error?.detail ||
          'No fue posible registrar el usuario.';
      }
    });
  }
}
