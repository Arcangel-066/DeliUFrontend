
import { Component, OnInit, CUSTOM_ELEMENTS_SCHEMA, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AlertController } from '@ionic/angular';
import { finalize } from 'rxjs';

import { CarritoService } from '../../services/carrito';
import { PedidoApi } from '../../services/pedido-api';
import { ItemCarrito } from '../../interfaces/item-carrito.interface';
import { Router } from '@angular/router';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-carrito',
  templateUrl: './carrito.page.html',
  styleUrls: ['./carrito.page.scss'],
  imports: [CommonModule, RouterLink],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class CarritoPage implements OnInit {

  productos: ItemCarrito[] = [];
  total: number = 0;
  procesando = false;

  private carritoService = inject(CarritoService);
  private pedidoApi = inject(PedidoApi);
  private router = inject(Router);
  private alertController = inject(AlertController);

  ngOnInit() {
    this.actualizarCarrito();
  }

  actualizarCarrito() {
    this.productos = this.carritoService.obtenerProductos();
    this.total = this.carritoService.obtenerTotal();
  }

  aumentarCantidad(id: number) {
    this.carritoService.aumentarCantidad(id);
    this.actualizarCarrito();
  }

  disminuirCantidad(id: number) {
    this.carritoService.disminuirCantidad(id);
    this.actualizarCarrito();
  }

  eliminarProducto(id: number) {
    this.carritoService.eliminarProducto(id);
    this.actualizarCarrito();
  }

  obtenerCantidadTotal(): number {
    return this.productos.reduce(
      (total, item) => total + item.cantidad,
      0
    );
  }

  
  confirmarPedido() {
    if (this.productos.length === 0 || this.procesando) {
      return;
    }

    const items = this.productos.map(item => ({
      producto_id: item.producto.id,
      cantidad: item.cantidad
    }));

    this.procesando = true;

    this.pedidoApi.confirmarPedido(items)
      .pipe(
        finalize(() => {
          this.procesando = false;
        })
      )
      .subscribe({
        next: async (respuesta: any) => {
          console.log('Pedido creado:', respuesta);

          this.carritoService.vaciarCarrito();
          this.actualizarCarrito();

          const alert = await this.alertController.create({
            header: '¡Pedido confirmado!',
            message: `Tu pedido #${respuesta.id} fue registrado correctamente. Total: $${respuesta.total}. Puedes consultar el historial para realizar el pago.`,
            buttons: [
              {
                text: 'Aceptar',
                handler: () => this.router.navigate(['/inicio'])
              }
            ]
          });

          await alert.present();
        },

        error: async (error: any) => {
          console.error('Error al confirmar pedido:', error);

          const alert = await this.alertController.create({
            header: 'Error',
            message: error.error?.detail || 'No se pudo registrar el pedido.',
            buttons: ['Aceptar']
          });

          await alert.present();
        }
      });
  }

}
