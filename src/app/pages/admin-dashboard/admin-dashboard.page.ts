
import {
  Component,
  OnInit,
  ChangeDetectorRef,CUSTOM_ELEMENTS_SCHEMA
} from '@angular/core';

import { CommonModule } from '@angular/common';

import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonButton,
  IonButtons,
  IonBackButton
} from '@ionic/angular';

import { Router } from '@angular/router';

import { PedidoApi } from '../../services/pedido-api';
import { ProductoApi } from '../../services/producto-api';
import { UsuarioApi } from '../../services/usuario-api';

@Component({
  selector: 'app-admin-dashboard',
  templateUrl: './admin-dashboard.page.html',
  styleUrls: ['./admin-dashboard.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonButton,
    IonButtons,
    IonBackButton
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AdminDashboardPage implements OnInit {

  totalPedidos = 0;
  totalProductos = 0;
  totalUsuarios = 0;
  pedidosPendientes = 0;

  pedidosEnPreparacion = 0;
  pedidosListos = 0;
  pedidosEntregados = 0;
  pedidosCancelados = 0;

  cargandoIndicadores = false;

  constructor(
    private router: Router,
    private pedidoApi: PedidoApi,
    private productoApi: ProductoApi,
    private usuarioApi: UsuarioApi,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.cargarIndicadores();
  }

  
  
  cargarIndicadores() {
    this.cargandoIndicadores = true;

    let consultasCompletadas = 0;

    const finalizarCarga = () => {
      consultasCompletadas++;

      if (consultasCompletadas === 3) {
        this.cargandoIndicadores = false;
        this.cdr.detectChanges();
      }
    };

    // Consultar pedidos
    this.pedidoApi.obtenerPedidos().subscribe({
      next: (respuesta: any) => {
        const pedidos = Array.isArray(respuesta)
          ? respuesta
          : respuesta.results || [];

        this.totalPedidos = pedidos.length;

        this.pedidosPendientes = pedidos.filter(
          (pedido: any) => pedido.estado === 'pendiente'
        ).length;

        this.pedidosEnPreparacion = pedidos.filter(
          (pedido: any) => pedido.estado === 'en_preparacion'
        ).length;

        this.pedidosListos = pedidos.filter(
          (pedido: any) => pedido.estado === 'listo'
        ).length;

        this.pedidosEntregados = pedidos.filter(
          (pedido: any) => pedido.estado === 'entregado'
        ).length;

        this.pedidosCancelados = pedidos.filter(
          (pedido: any) => pedido.estado === 'cancelado'
        ).length;

        finalizarCarga();
      },
      error: (error) => {
        console.error('Error al consultar pedidos:', error);
        finalizarCarga();
      }
    });

    // Consultar productos
    this.productoApi.obtenerProductos().subscribe({
      next: (respuesta) => {
        this.totalProductos = respuesta.results.length;
        finalizarCarga();
      },
      error: (error) => {
        console.error('Error al consultar productos:', error);
        finalizarCarga();
      }
    });

    // Consultar usuarios
    this.usuarioApi.obtenerUsuarios().subscribe({
      next: (respuesta: any) => {
        const usuarios = Array.isArray(respuesta)
          ? respuesta
          : respuesta.results || [];

        this.totalUsuarios = usuarios.length;
        finalizarCarga();
      },
      error: (error) => {
        console.error('Error al consultar usuarios:', error);
        finalizarCarga();
      }
    });
  }


  irA(ruta: string) {
    this.router.navigate([ruta]);
  }
}
