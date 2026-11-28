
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


  it('CP-10: actualizar cantidad de un producto', () => {
    const carrito = new Carrito();

    carrito.agregarProducto({
      id: 1,
      nombre: 'Teclado',
      precio: 25,
      cantidad: 2
    });

    carrito.actualizarCantidad(1, 4);

    expect(carrito.obtenerProductos()[0].cantidad).toBe(4);
    expect(carrito.calcularSubtotal()).toBe(100);
  });

  it('CP-11: eliminar un producto existente', () => {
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

    carrito.eliminarProducto(1);

    expect(carrito.obtenerProductos()).toEqual([
      {
        id: 2,
        nombre: 'Mouse',
        precio: 15,
        cantidad: 2
      }
    ]);

    expect(carrito.calcularTotal()).toBe(30);
  });

  it('CP-12: eliminar un producto inexistente', () => {
    const carrito = new Carrito();

    expect(() => {
      carrito.eliminarProducto(99);
    }).toThrow('Producto no encontrado');
  });


  it('CP-02: agregar dos productos', () => {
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
      cantidad: 1
    });

    expect(carrito.obtenerProductos()).toHaveLength(2);
  });

  it('CP-03: agregar producto con cantidad igual a 1', () => {
    const carrito = new Carrito();

    carrito.agregarProducto({
      id: 1,
      nombre: 'Teclado',
      precio: 25,
      cantidad: 1
    });

    expect(carrito.obtenerProductos()[0].cantidad).toBe(1);
  });

  it('CP-13: rechazar precio negativo', () => {
    const carrito = new Carrito();

    expect(() => {
      carrito.agregarProducto({
        id: 1,
        nombre: 'Teclado',
        precio: -25,
        cantidad: 2
      });
    }).toThrow(RangeError);
  });

  it('CP-14: rechazar cantidad igual a 0', () => {
    const carrito = new Carrito();

    expect(() => {
      carrito.agregarProducto({
        id: 1,
        nombre: 'Teclado',
        precio: 25,
        cantidad: 0
      });
    }).toThrow(RangeError);
  });

  it('CP-15: rechazar cantidad negativa', () => {
    const carrito = new Carrito();

    expect(() => {
      carrito.agregarProducto({
        id: 1,
        nombre: 'Teclado',
        precio: 25,
        cantidad: -2
      });
    }).toThrow(RangeError);
  });

  it('CP-16: rechazar descuento superior al 100 %', () => {
    const carrito = new Carrito();

    expect(() => {
      carrito.calcularTotal(101);
    }).toThrow(RangeError);
  });

  it('CP-17: rechazar descuento negativo', () => {
    const carrito = new Carrito();

    expect(() => {
      carrito.calcularTotal(-1);
    }).toThrow(RangeError);
  });

  it('CP-18: rechazar precio no numérico', () => {
    const carrito = new Carrito();

    expect(() => {
      carrito.agregarProducto({
        id: 1,
        nombre: 'Teclado',
        precio: 'veinticinco',
        cantidad: 2
      });
    }).toThrow(TypeError);
  });

  it('CP-19: rechazar cantidad decimal', () => {
    const carrito = new Carrito();

    expect(() => {
      carrito.agregarProducto({
        id: 1,
        nombre: 'Teclado',
        precio: 25,
        cantidad: 1.5
      });
    }).toThrow(RangeError);
  });

  it('CP-20: rechazar descuento no numérico', () => {
    const carrito = new Carrito();

    expect(() => {
      carrito.calcularTotal('diez');
    }).toThrow(TypeError);
  });

  it('CP-21: rechazar actualización con cantidad inválida', () => {
    const carrito = new Carrito();

    carrito.agregarProducto({
      id: 1,
      nombre: 'Teclado',
      precio: 25,
      cantidad: 2
    });

    expect(() => {
      carrito.actualizarCantidad(1, 0);
    }).toThrow(RangeError);

    expect(carrito.obtenerProductos()[0].cantidad).toBe(2);
  });

  it('CP-22: rechazar actualización de producto inexistente', () => {
    const carrito = new Carrito();

    expect(() => {
      carrito.actualizarCantidad(99, 2);
    }).toThrow('Producto no encontrado');
  });

  it('CP-23: rechazar precio infinito', () => {
    const carrito = new Carrito();

    expect(() => {
      carrito.agregarProducto({
        id: 1,
        nombre: 'Teclado',
        precio: Infinity,
        cantidad: 2
      });
    }).toThrow(TypeError);
  });

  it('CP-24: rechazar descuento NaN', () => {
    const carrito = new Carrito();

    expect(() => {
      carrito.calcularTotal(NaN);
    }).toThrow(TypeError);
  });


  it('CP-25: rechazar cantidad no numérica', () => {
    const carrito = new Carrito();

    expect(() => {
      carrito.agregarProducto({
        id: 1,
        nombre: 'Teclado',
        precio: 25,
        cantidad: 'dos'
      });
    }).toThrow(TypeError);

    expect(carrito.obtenerProductos()).toHaveLength(0);
  });

  it('CP-26: rechazar cantidad infinita', () => {
    const carrito = new Carrito();

    expect(() => {
      carrito.agregarProducto({
        id: 1,
        nombre: 'Teclado',
        precio: 25,
        cantidad: Infinity
      });
    }).toThrow(TypeError);
  });

  it('CP-27: rechazar actualización con cantidad NaN', () => {
    const carrito = new Carrito();

    carrito.agregarProducto({
      id: 1,
      nombre: 'Teclado',
      precio: 25,
      cantidad: 2
    });

    expect(() => {
      carrito.actualizarCantidad(1, NaN);
    }).toThrow(TypeError);

    expect(carrito.obtenerProductos()[0].cantidad).toBe(2);
    expect(carrito.calcularTotal()).toBe(50);
  });

  it('CP-28: aceptar producto con precio igual a cero', () => {
    const carrito = new Carrito();

    carrito.agregarProducto({
      id: 1,
      nombre: 'Producto promocional',
      precio: 0,
      cantidad: 1
    });

    expect(carrito.obtenerProductos()).toHaveLength(1);
    expect(carrito.calcularTotal()).toBe(0);
  });

  it('CP-29: aplicar descuento decimal válido', () => {
    const carrito = new Carrito();

    carrito.agregarProducto({
      id: 1,
      nombre: 'Monitor',
      precio: 100,
      cantidad: 2
    });

    expect(carrito.calcularTotal(12.5)).toBe(175);
  });

  it('CP-30: conservar el carrito después de rechazar un producto', () => {
    const carrito = new Carrito();

    carrito.agregarProducto({
      id: 1,
      nombre: 'Teclado',
      precio: 25,
      cantidad: 2
    });

    expect(() => {
      carrito.agregarProducto({
        id: 2,
        nombre: 'Mouse',
        precio: -15,
        cantidad: 1
      });
    }).toThrow(RangeError);

    expect(carrito.obtenerProductos()).toHaveLength(1);
    expect(carrito.calcularTotal()).toBe(50);
  });

});
