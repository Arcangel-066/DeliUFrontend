import { Component, CUSTOM_ELEMENTS_SCHEMA, Input, Output, EventEmitter } from '@angular/core';
import { Producto } from '../../interfaces/producto.interface';
import { DecimalPipe } from '@angular/common';

import { registerLocaleData } from '@angular/common';
import localeEsCo from '@angular/common/locales/es-CO';

registerLocaleData(localeEsCo);


@Component({
  selector: 'app-producto-card',
  templateUrl: './producto-card.component.html',
  styleUrls: ['./producto-card.component.scss'],
  standalone: true,
  imports: [DecimalPipe],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class ProductoCardComponent {

  @Input() id = 0;
  @Input() nombre = '';
  @Input() descripcion = '';
  @Input() precio = 0;
  @Input() categoria = 0;
  @Input() categoria_nombre = '';
  @Input() disponible = false;
  @Input() tiempo_preparacion = 0;
  @Input() imagen = '';

  @Output() agregar = new EventEmitter<Producto>();

  agregarAlPedido() {
    this.agregar.emit({
      id: this.id,
      nombre: this.nombre,
      descripcion: this.descripcion,
      precio: this.precio,
      categoria: this.categoria,
      categoria_nombre: this.categoria_nombre,
      disponible: this.disponible,
      tiempo_preparacion: this.tiempo_preparacion
    });
  }

}
