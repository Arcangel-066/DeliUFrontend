import { Component, CUSTOM_ELEMENTS_SCHEMA, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonInput } from '@ionic/angular';

import { ProductoCardComponent } from '../../components/producto-card/producto-card.component';
import { CarritoComponent } from '../../components/carrito/carrito.component';
import { Producto } from '../../interfaces/producto.interface';
import { CarritoService } from '../../services/carrito';
import { ProductoApi } from '../../services/producto-api';
import { ItemCarrito } from '../../interfaces/item-carrito.interface';
import { AuthService } from '../../services/auth';
import { Router } from '@angular/router';



@Component({
  selector: 'app-inicio',
  templateUrl: './inicio.page.html',
  styleUrls: ['./inicio.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    ProductoCardComponent,
    RouterLink,
    CarritoComponent,
],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})


export class InicioPage implements OnInit {
  private carritoService = inject(CarritoService);
  private productoApi = inject(ProductoApi);
  private cdr = inject(ChangeDetectorRef);
  private authService = inject(AuthService);
  private router = inject(Router);

  nombre = 'Alejo';

  titulo = 'Bienvenido a DeliU';

  mensaje = 'Tu cafetería universitaria';

  productos: Producto[] = [];

  imagenesProductos: { [nombre: string]: string } = {
    'Agua 600ml': 'assets/productos/agua.jpg',
    'Arepa con queso': 'assets/productos/arepa-queso.jpg',
    'Bandeja ejecutiva': 'assets/productos/bandeja-ejecutiva.jpg',
    'Café americano': 'assets/productos/cafe-americano.jpg',
    'Chocoramo': 'assets/productos/chocoramo.jpg'
  };

  obtenerImagen(nombre: string): string {
    return this.imagenesProductos[nombre] || 'assets/productos/default.jpg';
  }

  cerrarSesion() {
    this.authService.cerrarSesion().subscribe({
      next: () => {
        localStorage.removeItem('token');
        localStorage.removeItem('usuario');
        this.router.navigate(['/login']);
      },
      error: () => {
        localStorage.removeItem('token');
        localStorage.removeItem('usuario');
        this.router.navigate(['/login']);
      }
    });
  }

  agregarProducto(producto: Producto) {
    this.carritoService.agregarProducto(producto);

    console.log('Producto agregado:', producto);
    console.log('Carrito:', this.productosCarrito);
  }

  get productosCarrito(): ItemCarrito[] {
    return this.carritoService.obtenerProductos();
  }

  ngOnInit() {
    console.log('Iniciando consulta de productos...');

    this.productoApi.obtenerProductos().subscribe({
      next: (respuesta) => {
        console.log('Respuesta completa de Django:', respuesta);
        console.log('Resultados:', respuesta.results);

        this.productos = respuesta.results;
        

        console.log('Cantidad asignada:', this.productos.length);

        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error al consultar productos:', error);
      }
    });
  }

  usuario: any = JSON.parse(
    localStorage.getItem('usuario') || '{}'
  );

  ionViewWillEnter() {
    this.usuario = JSON.parse(
      localStorage.getItem('usuario') || '{}'
    );

    this.cdr.detectChanges();
  }

}