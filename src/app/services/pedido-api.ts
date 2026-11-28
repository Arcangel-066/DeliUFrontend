
import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class PedidoApi {

  private http = inject(HttpClient);

  // URL base de pedidos
  private url = `${environment.apiUrl}/api/pedidos/`;

  // Confirmar un pedido
  confirmarPedido(
    items: { producto_id: number; cantidad: number }[]
  ): Observable<any> {

    const headers = this.obtenerHeaders();

    return this.http.post(
      `${this.url}confirmar/`,
      { items },
      { headers }
    );
  }

  // Consultar pedidos
  obtenerPedidos(): Observable<any> {

    return this.http.get(
      this.url,
      { headers: this.obtenerHeaders() }
    );
  }

  // Pagar un pedido
  pagarPedido(
    pedidoId: number,
    metodo: 'tarjeta' | 'pse' | 'efectivo'
  ): Observable<any> {

    return this.http.post(
      `${this.url}${pedidoId}/pagar/`,
      { metodo },
      { headers: this.obtenerHeaders() }
    );
  }

  // Actualizar estado de un pedido
  actualizarEstado(
    pedidoId: number,
    estado: string
  ): Observable<any> {

    return this.http.patch(
      `${this.url}${pedidoId}/estado/`,
      { estado },
      { headers: this.obtenerHeaders() }
    );
  }

  // Obtener token de autenticación
  private obtenerHeaders(): HttpHeaders {

    const token = localStorage.getItem('token');

    return new HttpHeaders({
      Authorization: `Token ${token}`
    });
  }
}
