
import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, map } from 'rxjs';

import { RespuestaProductos } from '../interfaces/respuesta-productos.interface';
import { Categoria } from '../interfaces/categoria.interface';
import { environment } from '../../environments/environment';

interface RespuestaCategorias {
  count: number;
  next: string | null;
  previous: string | null;
  results: Categoria[];
}

@Injectable({
  providedIn: 'root'
})
export class ProductoApi {

  private http = inject(HttpClient);

  private url = `${environment.apiUrl}/api/productos/`;
  private urlCategorias = `${environment.apiUrl}/api/categorias/`;

  private obtenerHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');

    return new HttpHeaders({
      Authorization: `Token ${token}`
    });
  }

  // Obtener productos
  obtenerProductos(): Observable<RespuestaProductos> {
    return this.http.get<RespuestaProductos>(this.url).pipe(
      map(respuesta => ({
        ...respuesta,
        results: respuesta.results.map(producto => ({
          ...producto,
          precio: Number(producto.precio)
        }))
      }))
    );
  }

  // Obtener categorías
 obtenerCategorias(): Observable<Categoria[]> {
    return this.http
      .get<RespuestaCategorias>(this.urlCategorias)
      .pipe(
        map(respuesta => respuesta.results)
      );
  }

  // Crear producto
  crearProducto(producto: any): Observable<any> {
    return this.http.post(this.url, producto, {
      headers: this.obtenerHeaders()
    });
  }

  // Actualizar producto
  actualizarProducto(id: number, producto: any): Observable<any> {
    return this.http.put(`${this.url}${id}/`, producto, {
      headers: this.obtenerHeaders()
    });
  }

  // Eliminar producto
  eliminarProducto(id: number): Observable<any> {
    return this.http.delete(`${this.url}${id}/`, {
      headers: this.obtenerHeaders()
    });
  }

  
  
}
