
import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface Usuario {
  id: number;
  username: string;
  first_name: string;
  last_name: string;
  email: string;
  is_staff: boolean;
  is_active: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class UsuarioApi {

  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/api/usuarios/`;

  obtenerUsuarios(): Observable<Usuario[]> {
    return this.http.get<Usuario[]>(this.url, {
      headers: this.obtenerHeaders()
    });
  }

  obtenerUsuario(id: number): Observable<Usuario> {
    return this.http.get<Usuario>(`${this.url}${id}/`, {
      headers: this.obtenerHeaders()
    });
  }

  private obtenerHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');

    return new HttpHeaders({
      Authorization: `Token ${token}`
    });
  }

  cambiarEstado(id: number, is_active: boolean): Observable<Usuario> {
    return this.http.patch<Usuario>(
      `${this.url}${id}/estado/`,
      { is_active },
      { headers: this.obtenerHeaders() }
    );
  }

  cambiarRol(id: number, is_staff: boolean): Observable<Usuario> {
    return this.http.patch<Usuario>(
      `${this.url}${id}/rol/`,
      { is_staff },
      { headers: this.obtenerHeaders() }
    );
  }

}
