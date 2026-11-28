
import { describe, it, expect } from 'vitest';
import { Carrito } from '../src/carrito.js';

describe('Carrito de compras', () => {

  it('CP-01: agregar un producto válido', () => {
    const carrito = new Carrito();

    const producto = {
      id: 1,
      nombre: 'Teclado',
      precio: 25,
      cantidad: 2
    };

    carrito.agregarProducto(producto);

    expect(carrito.obtenerProductos()).toEqual([
      {
        id: 1,
        nombre: 'Teclado',
        precio: 25,
        cantidad: 2
      }
    ]);
  });

});
