import { Component, OnInit, CUSTOM_ELEMENTS_SCHEMA, ChangeDetectorRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PedidoApi } from '../../services/pedido-api';

@Component({
  selector: 'app-admin-pedidos',
  templateUrl: './admin-pedidos.page.html',
  styleUrls: ['./admin-pedidos.page.scss'],
  standalone: true,
  imports: [CommonModule, RouterLink],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AdminPedidosPage implements OnInit {

  private pedidoApi = inject(PedidoApi);
  private cdr = inject(ChangeDetectorRef);

  pedidos: any[] = [];
  cargando = true;
  error = '';

  ngOnInit() {
    this.cargarPedidos();
  }

  cargarPedidos() {
    this.cargando = true;
    this.error = '';

    this.pedidoApi.obtenerPedidos().subscribe({
      next: (respuesta) => {
        this.pedidos = respuesta.results || [];
        this.cargando = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error al cargar pedidos:', err);
        this.error = 'No fue posible cargar los pedidos.';
        this.cargando = false;
        this.cdr.detectChanges();
      }
    });
  }

  cambiarEstado(pedido: any, nuevoEstado: string) {
    this.pedidoApi.actualizarEstado(
      pedido.id,
      nuevoEstado
    ).subscribe({
      next: (respuesta) => {
        pedido.estado = respuesta.estado;
        console.log('Estado actualizado:', respuesta.estado);
      },
      error: (err) => {
        console.error('Error al actualizar estado:', err);
        alert(err.error?.detail || 'No fue posible actualizar el estado.');
      }
    });
  
  }

  
}