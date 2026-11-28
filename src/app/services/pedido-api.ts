
import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { finalize } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PedidoApi {

  private http = inject(HttpClient);

  private url = 'http://127.0.0.1:8000/api/pedidos/confirmar/';

  confirmarPedido(items: { producto_id: number; cantidad: number }[]): Observable<any> {

    const token = localStorage.getItem('token');

    const headers = new HttpHeaders({
      Authorization: `Token ${token}`
    });

    return this.http.post(
      this.url,
      { items },
      { headers }
    );
  }

  obtenerPedidos(): Observable<any> {
    const token = localStorage.getItem('token');

    const headers = new HttpHeaders({
      Authorization: `Token ${token}`
    });

    return this.http.get(
      this.url.replace('confirmar/', ''),
      { headers }
    );
  }

  pagarPedido(pedidoId: number, metodo: 'tarjeta' | 'pse' | 'efectivo'): Observable<any> {
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders({
      Authorization: `Token ${token}`
    });

    return this.http.post(
      `http://127.0.0.1:8000/api/pedidos/${pedidoId}/pagar/`,
      { metodo },
      { headers }
    );
  }

  actualizarEstado(pedidoId: number, estado: string): Observable<any> {
    const token = localStorage.getItem('token');
    
    const headers = new HttpHeaders({
      Authorization: `Token ${token}`
    });
  
    return this.http.patch(
      `http://127.0.0.1:8000/api/pedidos/${pedidoId}/estado/`,
      { estado },
      { headers }
    );
  }
}
