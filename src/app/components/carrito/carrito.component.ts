import { Component, Input, inject} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Producto } from '../../interfaces/producto.interface';
import { ItemCarrito } from '../../interfaces/item-carrito.interface';
import { IonCardContent, IonCard, IonCardHeader, IonCardTitle, IonButton } from "@ionic/angular";

import { CarritoService } from '../../services/carrito';

@Component({
  selector: 'app-carrito',
  templateUrl: './carrito.component.html',
  styleUrls: ['./carrito.component.scss'],
  standalone: true,
  imports: [IonButton, IonCardTitle, IonCardHeader, IonCard, IonCardContent, CommonModule]
})

export class CarritoComponent {

  @Input() productos: ItemCarrito[] = [];

  private carritoService = inject(CarritoService);

aumentar(id: number) {
  this.carritoService.aumentarCantidad(id);
}

disminuir(id: number) {
  this.carritoService.disminuirCantidad(id);
}

eliminar(id: number) {
  this.carritoService.eliminarProducto(id);
}

  obtenerTotal(): number {
    return this.productos.reduce(
      (total, item) => total + (item.producto?.precio ?? 0) * item.cantidad,
      0
    );
  }

}
