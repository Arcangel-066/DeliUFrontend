export interface Producto {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
  categoria: number;
  categoria_nombre: string;
  disponible: boolean;
  tiempo_preparacion: number;
}