import { Producto } from './producto.interface';

export interface RespuestaProductos {
  count: number;
  next: string | null;
  previous: string | null;
  results: Producto[];
}
