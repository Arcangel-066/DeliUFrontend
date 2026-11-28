
import { Component, OnInit, ChangeDetectorRef, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonButton,
  IonItem,
  IonLabel,
  IonSearchbar
} from '@ionic/angular';

import { UsuarioApi, Usuario } from '../../services/usuario-api';

@Component({
  selector: 'app-admin-usuarios',
  templateUrl: './admin-usuarios.page.html',
  styleUrls: ['./admin-usuarios.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonButton,
    IonItem,
    IonLabel,
    IonSearchbar,
    RouterLink
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AdminUsuariosPage implements OnInit {

  usuarios: Usuario[] = [];
  usuariosFiltrados: Usuario[] = [];
  busqueda = '';
  cargando = false;
  error = '';

  constructor(
    private usuarioApi: UsuarioApi,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.cargarUsuarios();
  }

  cargarUsuarios() {
    this.cargando = true;
    this.error = '';

    this.usuarioApi.obtenerUsuarios().subscribe({
      next: (respuesta: any) => {
        this.usuarios = Array.isArray(respuesta)
          ? respuesta
          : respuesta.results || [];

        this.filtrarUsuarios();
        this.cargando = false;
        this.cdr.detectChanges();
      },
      error: (err: unknown) => {
        console.error('Error al cargar usuarios:', err);
        this.error = 'No fue posible cargar los usuarios.';
        this.cargando = false;
        this.cdr.detectChanges();
      }
    });
  }

  filtrarUsuarios() {
    const texto = this.busqueda.toLowerCase().trim();

    this.usuariosFiltrados = this.usuarios.filter(usuario =>
      (usuario.username || '').toLowerCase().includes(texto) ||
      (usuario.email || '').toLowerCase().includes(texto) ||
      (usuario.first_name || '').toLowerCase().includes(texto) ||
      (usuario.last_name || '').toLowerCase().includes(texto)
    );
  }

  cambiarEstado(usuario: Usuario) {
    const nuevoEstado = !usuario.is_active;
    const accion = nuevoEstado ? 'activar' : 'desactivar';

    if (!confirm(`¿Deseas ${accion} al usuario ${usuario.username}?`)) {
      return;
    }

    this.usuarioApi.cambiarEstado(usuario.id, nuevoEstado).subscribe({
      next: (respuesta) => {

        // Actualizar la lista original
        this.usuarios = this.usuarios.map(u =>
          u.id === respuesta.id ? respuesta : u
        );

        // Actualizar también la lista visible
        this.usuariosFiltrados = this.usuariosFiltrados.map(u =>
          u.id === respuesta.id ? respuesta : u
        );

        this.cdr.detectChanges();

        alert(`Usuario ${nuevoEstado ? 'activado' : 'desactivado'} correctamente.`);
      },
      error: (err) => {
        console.error('Error al cambiar estado:', err);
        alert('No fue posible cambiar el estado del usuario.');
      }
    });
  }

  cambiarRol(usuario: Usuario) {
    const nuevoRol = !usuario.is_staff;
    const nombreRol = nuevoRol ? 'Administrador' : 'Estudiante';

    if (!confirm(`¿Deseas cambiar el rol de ${usuario.username} a ${nombreRol}?`)) {
      return;
    }

    this.usuarioApi.cambiarRol(usuario.id, nuevoRol).subscribe({
      next: (respuesta) => {

        // Actualizar la lista original
        this.usuarios = this.usuarios.map(u =>
          u.id === respuesta.id ? respuesta : u
        );

        // Actualizar la lista filtrada
        this.usuariosFiltrados = this.usuariosFiltrados.map(u =>
          u.id === respuesta.id ? respuesta : u
        );

        // Forzar actualización visual
        this.cdr.detectChanges();

        alert(`Rol actualizado a ${nombreRol} correctamente.`);
      },
      error: (err) => {
        console.error('Error al cambiar el rol:', err);
        alert('No fue posible cambiar el rol del usuario.');
      }
    });
  }


}
