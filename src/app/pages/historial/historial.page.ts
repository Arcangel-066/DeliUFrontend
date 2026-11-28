import { Component, OnInit, CUSTOM_ELEMENTS_SCHEMA, ChangeDetectorRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

import { PedidoApi } from '../../services/pedido-api';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-historial',
  templateUrl: './historial.page.html',
  styleUrls: ['./historial.page.scss'],
  standalone: true,
  imports: [CommonModule, RouterLink],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class HistorialPage implements OnInit {

  private pedidoApi = inject(PedidoApi);
  private alertController = inject(AlertController);
  private cdr = inject(ChangeDetectorRef);

  pedidos: any[] = [];
  cargando = true;
  error = '';

  ngOnInit() {
    this.cargarPedidos();
  }

  cargarPedidos() {
    this.cargando = true;

    this.pedidoApi.obtenerPedidos().subscribe({
      next: (respuesta) => {
        console.log('RESPUESTA DEL HISTORIAL:', respuesta);

        this.pedidos = respuesta.results || [];
        console.log('PEDIDOS CARGADOS:', this.pedidos);

        this.cargando = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('ERROR AL CARGAR HISTORIAL:', err);
        this.error = 'No fue posible cargar el historial.';
        this.cargando = false;
        this.cdr.detectChanges(); 
      }
    });
  }

  async realizarPago(pedido: any) {
    const alert = await this.alertController.create({
      header: 'Seleccionar método de pago',
      message: `Pedido #${pedido.id} - Total: $${pedido.total}`,
      inputs: [
        {
          type: 'radio',
          label: 'Tarjeta de crédito/débito',
          value: 'tarjeta'
        },
        {
          type: 'radio',
          label: 'PSE',
          value: 'pse'
        },
        {
          type: 'radio',
          label: 'Efectivo',
          value: 'efectivo'
        }
      ],
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel'
        },
        {
          text: 'Continuar',
          handler: (metodo) => {
            if (metodo) {
              this.procesarPago(pedido.id, metodo);
            }
          }
        }
      ]
    });

    await alert.present();
  }

  procesarPago(pedidoId: number, metodo: 'tarjeta' | 'pse' | 'efectivo') {
    this.pedidoApi.pagarPedido(pedidoId, metodo).subscribe({
      next: async (respuesta) => {

        const alert = await this.alertController.create({
          header: '¡Pago exitoso!',
          message: `Referencia: ${respuesta.pago.referencia}`,
          buttons: ['Aceptar']
        });

        await alert.present();

        this.cargarPedidos();
      },

      error: async (err) => {

        const mensaje = err.error?.detail || 'No fue posible procesar el pago.';

        const alert = await this.alertController.create({
          header: 'Error en el pago',
          message: mensaje,
          buttons: ['Aceptar']
        });

        await alert.present();
      }
    });
  }
}