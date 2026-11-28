
import { Component, OnInit,  CUSTOM_ELEMENTS_SCHEMA, ChangeDetectorRef, inject } from '@angular/core';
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
  IonInput,
  IonTextarea,
  IonSelect,
  IonSelectOption,
  IonToggle
} from '@ionic/angular';

import { ProductoApi } from '../../services/producto-api';
import { Producto } from '../../interfaces/producto.interface';
import { Categoria } from '../../interfaces/categoria.interface';

@Component({
  selector: 'app-admin-productos',
  templateUrl: './admin-productos.page.html',
  styleUrls: ['./admin-productos.page.scss'],
  imports: [
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonButton,
  IonItem,
  IonLabel,
  IonInput,
  IonTextarea,
  IonSelect,
  IonSelectOption,
  IonToggle,
  CommonModule,
  FormsModule,
  RouterLink
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})


export class AdminProductosPage implements OnInit {

  private productoApi = inject(ProductoApi);
  private cdr = inject(ChangeDetectorRef);

  productos: Producto[] = [];
  cargando = true;
  error = '';

  ngOnInit() {
    this.cargarProductos();
  }

  cargarProductos() {
    this.cargando = true;
    this.error = '';

    this.productoApi.obtenerProductos().subscribe({
      next: (respuesta) => {
        this.productos = respuesta.results;
        this.cargando = false;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error al cargar productos:', error);
        this.error = 'No fue posible cargar los productos.';
        this.cargando = false;
        this.cdr.detectChanges();
      }
    });
  }

  categorias: Categoria[] = [];

  mostrarFormularioProducto = false;
  modoEdicion = false;

  productoId: number | null = null;

  productoFormulario = {
    nombre: '',
    descripcion: '',
    precio: 0,
    categoria: 0,
    disponible: true,
    tiempo_preparacion: 1
  };

  mostrarFormulario() {
    this.modoEdicion = false;
    this.productoId = null;
  
    this.productoFormulario = {
      nombre: '',
      descripcion: '',
      precio: 0,
      categoria: 0,
      disponible: true,
      tiempo_preparacion: 1
    };
  
    this.cargarCategorias();
    this.mostrarFormularioProducto = true;
    
    setTimeout(() => {document.getElementById('formulario-producto')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }, 100);
  }
  
  cargarCategorias() {
    this.productoApi.obtenerCategorias().subscribe({
      next: (categorias) => {
        this.categorias = categorias;

        console.log('Categorías recibidas:', categorias);

        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error al cargar categorías:', error);
      }
    });
  }
  
  cerrarFormulario() {
    this.mostrarFormularioProducto = false;
  }

  guardarProducto() {
    if (
      !this.productoFormulario.nombre.trim() ||
      !this.productoFormulario.descripcion.trim() ||
      this.productoFormulario.precio <= 0 ||
      !this.productoFormulario.categoria ||
      this.productoFormulario.tiempo_preparacion <= 0
    ) {
      alert('Completa todos los campos correctamente.');
      return;
    }

    const operacion = this.modoEdicion && this.productoId !== null
      ? this.productoApi.actualizarProducto(
          this.productoId,
          this.productoFormulario
        )
      : this.productoApi.crearProducto(this.productoFormulario);

    operacion.subscribe({

      next: () => {
        alert(
          this.modoEdicion
            ? 'Producto actualizado correctamente.'
            : 'Producto registrado correctamente.'
        );

        this.cerrarFormulario();
        this.cargarProductos();
      },

      error: (error) => {
        console.error('Error al guardar producto:', error);
        alert('No se pudo guardar el producto.');
      }

    });

  }

  editarProducto(producto: Producto) {
    this.modoEdicion = true;
    this.productoId = producto.id;

    this.productoFormulario = {
      nombre: producto.nombre,
      descripcion: producto.descripcion,
      precio: producto.precio,
      categoria: producto.categoria,
      disponible: producto.disponible,
      tiempo_preparacion: producto.tiempo_preparacion
    };

    this.cargarCategorias();
    this.mostrarFormularioProducto = true;

    setTimeout(() => {document.getElementById('formulario-producto')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }, 100);
  }

  eliminarProducto(producto: Producto) {

    const confirmar = confirm(
      `¿Estás seguro de eliminar "${producto.nombre}"?`
    );

    if (!confirmar) {
      return;
    }

    this.productoApi.eliminarProducto(producto.id).subscribe({

      next: () => {
        alert('Producto eliminado correctamente.');
        this.cargarProductos();
      },

      error: (error) => {
        console.error('Error al eliminar producto:', error);
        alert('No se pudo eliminar el producto.');
      }

    });

  }
}
