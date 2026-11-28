
import { Component, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { finalize } from 'rxjs';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class LoginPage {

  private authService = inject(AuthService);
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef);

  correo: string = '';
  contrasena: string = '';
  cargando: boolean = false;
  error: string = '';

  iniciarSesion() {

    if (!this.correo.trim() || !this.contrasena) {
      this.error = 'Completa todos los campos.';
      return;
    }

    this.cargando = true;
    this.error = '';

    this.authService.iniciarSesion({
      username: this.correo.trim(),
      password: this.contrasena
    })
    .pipe(
      finalize(() => {
        this.cargando = false;
        this.cdr.detectChanges();
      })
    )
    .subscribe({
      next: (respuesta) => {
        localStorage.setItem('token', respuesta.token);
        localStorage.setItem('usuario', JSON.stringify(respuesta.user));

        this.router.navigate(['/inicio']);
      },
      error: (err) => {
        console.log('ERROR LOGIN:', err);
            
        if (err.status === 403) {
          this.error = err.error?.detail || 'Tu cuenta se encuentra desactivada.';
        } else if (err.status === 401) {
          this.error = 'Usuario o contraseña incorrectos.';
        } else {
          this.error = 'No fue posible iniciar sesión. Inténtalo nuevamente.';
        }
      
        this.cdr.detectChanges();
      }
    });
  }

  limpiarError() {
    this.error = '';
  }
}
