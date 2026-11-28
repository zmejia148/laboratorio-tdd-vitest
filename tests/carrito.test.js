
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

  it('CP-04: calcular subtotal de un producto', () => {
    const carrito = new Carrito();

    carrito.agregarProducto({
      id: 1,
      nombre: 'Teclado',
      precio: 25,
      cantidad: 2
    });

    expect(carrito.calcularSubtotal()).toBe(50);
  });

  it('CP-05: calcular total de varios productos', () => {
    const carrito = new Carrito();

    carrito.agregarProducto({
      id: 1,
      nombre: 'Teclado',
      precio: 25,
      cantidad: 2
    });

    carrito.agregarProducto({
      id: 2,
      nombre: 'Mouse',
      precio: 15,
      cantidad: 2
    });

    expect(carrito.calcularTotal()).toBe(80);
  });

  it('CP-06: calcular total de un carrito vacío', () => {
    const carrito = new Carrito();

    expect(carrito.calcularTotal()).toBe(0);
  });

  it('CP-07: aplicar descuento del 10 %', () => {
    const carrito = new Carrito();

    carrito.agregarProducto({
      id: 1,
      nombre: 'Monitor',
      precio: 100,
      cantidad: 2
    });

    expect(carrito.calcularTotal(10)).toBe(180);
  });

  it('CP-08: aplicar descuento del 0 %', () => {
    const carrito = new Carrito();

    carrito.agregarProducto({
      id: 1,
      nombre: 'Monitor',
      precio: 100,
      cantidad: 2
    });

    expect(carrito.calcularTotal(0)).toBe(200);
  });

  it('CP-09: aplicar descuento del 100 %', () => {
    const carrito = new Carrito();

    carrito.agregarProducto({
      id: 1,
      nombre: 'Monitor',
      precio: 100,
      cantidad: 2
    });

    expect(carrito.calcularTotal(100)).toBe(0);
  });

});
