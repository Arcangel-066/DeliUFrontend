
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

interface RespuestaAuth {
  message: string;
  token: string;
  user: {
    id: number;
    username: string;
    first_name: string;
    last_name: string;
    email: string;
    is_staff: boolean;
  };
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private http = inject(HttpClient);

  private url = `${environment.apiUrl}/api/auth/`;

  iniciarSesion(datos: {
    username: string;
    password: string;
  }): Observable<RespuestaAuth> {
    return this.http.post<RespuestaAuth>(
      this.url + 'login/',
      datos
    );
  }

  registrarUsuario(datos: {
    username: string;
    first_name: string;
    last_name: string;
    email: string;
    password: string;
    role?: string;
  }): Observable<RespuestaAuth> {
    return this.http.post<RespuestaAuth>(
      this.url + 'register/',
      datos
    );
  }


  cerrarSesion() {
    return this.http.post(
      this.url + 'logout/',
      {},
      {
        headers: {
          Authorization: `Token ${localStorage.getItem('token')}`
        }
      }
    );
  }

  verificarSesion(): Observable<any> {
  
    const token = localStorage.getItem('token');
  
    return this.http.get(
      this.url + 'me/',
      {
        headers: {
          Authorization: `Token ${token}`
        }
      }
    );
  }
}
