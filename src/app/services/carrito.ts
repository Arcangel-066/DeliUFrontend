
import { Injectable } from '@angular/core';
import { Producto } from '../interfaces/producto.interface';
import { ItemCarrito } from '../interfaces/item-carrito.interface';

@Injectable({
  providedIn: 'root'
})
export class CarritoService {

  private productos: ItemCarrito[] = [];

  agregarProducto(producto: Producto) {
    const existente = this.productos.find(
      item => item.producto.id === producto.id
    );

    if (existente) {
      existente.cantidad++;
    } else {
      this.productos.push({
        producto: producto,
        cantidad: 1
      });
    }
  }

  aumentarCantidad(id: number) {
    const item = this.productos.find(
      item => item.producto.id === id
    );

    if (item) {
      item.cantidad++;
    }
  }

  disminuirCantidad(id: number) {
    const item = this.productos.find(
      item => item.producto.id === id
    );

    if (item) {
      item.cantidad--;

      if (item.cantidad <= 0) {
        this.eliminarProducto(id);
      }
    }
  }

  obtenerProductos(): ItemCarrito[] {
    return this.productos.map(item => ({
      ...item
    }));
  }

  eliminarProducto(id: number) {
    this.productos = this.productos.filter(
      item => item.producto.id !== id
    );
  }

  obtenerTotal(): number {
    let total = 0;

    for (let item of this.productos) {
      total += item.producto.precio * item.cantidad;
    }

    return total;
  }

  vaciarCarrito() {
    this.productos = [];
  }
}
