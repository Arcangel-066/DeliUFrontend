
import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';



import { Categoria } from '../interfaces/categoria.interface';

@Injectable({
  providedIn: 'root'
})
export class CategoriaApi {

  private http = inject(HttpClient);

  private url = `${environment.apiUrl}/api/categorias/`;

  // Consultar todas las categorías
  obtenerCategorias(): Observable<any> {
    return this.http.get(this.url);
  }

  // Crear una categoría
  crearCategoria(categoria: Omit<Categoria, 'id'>): Observable<Categoria> {
    return this.http.post<Categoria>(
      this.url,
      categoria,
      { headers: this.obtenerHeaders() }
    );
  }

  // Actualizar una categoría
  actualizarCategoria(
    id: number,
    categoria: Omit<Categoria, 'id'>
  ): Observable<Categoria> {
    return this.http.put<Categoria>(
      `${this.url}${id}/`,
      categoria,
      { headers: this.obtenerHeaders() }
    );
  }

  // Eliminar una categoría
  eliminarCategoria(id: number): Observable<any> {
    return this.http.delete(
      `${this.url}${id}/`,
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
