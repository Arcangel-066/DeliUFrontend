
import { Component, OnInit, ChangeDetectorRef, inject, CUSTOM_ELEMENTS_SCHEMA} from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonItem,
  IonInput,
  IonTextarea,
  IonButton
} from '@ionic/angular';

import { CategoriaApi } from '../../services/categoria-api';
import { Categoria } from '../../interfaces/categoria.interface';

@Component({
  selector: 'app-admin-categorias',
  templateUrl: './admin-categorias.page.html',
  styleUrls: ['./admin-categorias.page.scss'],
  imports: [
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonItem,
  IonInput,
  IonTextarea,
  IonButton,
  CommonModule,
  FormsModule,
  RouterLink
],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})

export class AdminCategoriasPage implements OnInit {

  private categoriaApi = inject(CategoriaApi);
  private cdr = inject(ChangeDetectorRef);

  categorias: Categoria[] = [];
  cargando = true;
  error = '';

  mostrarFormulario = false;
  editando = false;
  categoriaId: number | null = null;
  
  categoriaFormulario = {
    nombre: '',
    descripcion: ''
  };

  ngOnInit() {
    this.cargarCategorias();
  }

  cargarCategorias() {
    this.cargando = true;
    this.error = '';

    this.categoriaApi.obtenerCategorias().subscribe({
      next: (respuesta: any) => {
        this.categorias = respuesta.results;
        this.cargando = false;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error al cargar categorías:', error);
        this.error = 'No fue posible cargar las categorías.';
        this.cargando = false;
        this.cdr.detectChanges();
      }
    });
  }

  abrirFormulario() {
    this.mostrarFormulario = true;
  }

  guardarCategoria() {
    if (!this.categoriaFormulario.nombre.trim()) {
      alert('Ingresa el nombre de la categoría.');
      return;
    }

    const operacion = this.editando && this.categoriaId !== null
      ? this.categoriaApi.actualizarCategoria(
          this.categoriaId,
          this.categoriaFormulario
        )
      : this.categoriaApi.crearCategoria(this.categoriaFormulario);

    operacion.subscribe({

      next: () => {
        alert(
          this.editando
            ? 'Categoría actualizada correctamente.'
            : 'Categoría registrada correctamente.'
        );

        this.cancelarFormulario();
        this.cargarCategorias();
      },

      error: (error) => {
        console.error('Error al guardar categoría:', error);
        alert('No fue posible guardar la categoría.');
      }

    });
  }

  editarCategoria(categoria: Categoria) {
    this.editando = true;
    this.categoriaId = categoria.id;

    this.categoriaFormulario = {
      nombre: categoria.nombre,
      descripcion: categoria.descripcion
    };

    this.mostrarFormulario = true;
  }

  eliminarCategoria(categoria: Categoria) {
    const confirmar = confirm(
      `¿Estás seguro de eliminar la categoría "${categoria.nombre}"?`
    );

    if (!confirmar) {
      return;
    }

    this.categoriaApi.eliminarCategoria(categoria.id).subscribe({

      next: () => {
        alert('Categoría eliminada correctamente.');
        this.cargarCategorias();
      },

      error: (error) => {
        console.error('Error al eliminar categoría:', error);
        alert(
          'No fue posible eliminar la categoría. Comprueba si tiene productos asociados.'
        );
      }

    });
  }
  
  cancelarFormulario() {
    this.mostrarFormulario = false;
    this.editando = false;
    this.categoriaId = null;

    this.categoriaFormulario = {
      nombre: '',
      descripcion: ''
    };
  }

  
}