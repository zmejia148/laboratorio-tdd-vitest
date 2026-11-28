
export class Carrito {

  #productos;

  constructor() {
    this.#productos = [];
  }

  // Métodos privados de validación

  #validarPrecio(precio) {
    if (!Number.isFinite(precio)) {
      throw new TypeError(
        'El precio debe ser un número finito'
      );
    }

    if (precio < 0) {
      throw new RangeError(
        'El precio no puede ser negativo'
      );
    }
  }

  #validarCantidad(cantidad) {
    if (!Number.isFinite(cantidad)) {
      throw new TypeError(
        'La cantidad debe ser un número finito'
      );
    }

    if (!Number.isInteger(cantidad) || cantidad <= 0) {
      throw new RangeError(
        'La cantidad debe ser un número entero positivo'
      );
    }
  }

  #validarDescuento(descuento) {
    if (!Number.isFinite(descuento)) {
      throw new TypeError(
        'El descuento debe ser un número finito'
      );
    }

    if (descuento < 0 || descuento > 100) {
      throw new RangeError(
        'El descuento debe estar entre 0 y 100'
      );
    }
  }

  #buscarIndiceProducto(id) {
    const indice = this.#productos.findIndex(
      producto => producto.id === id
    );

    if (indice === -1) {
      throw new Error('Producto no encontrado');
    }

    return indice;
  }

  // Métodos públicos del carrito

  agregarProducto(producto) {
    this.#validarPrecio(producto.precio);
    this.#validarCantidad(producto.cantidad);

    this.#productos.push(producto);
  }

  obtenerProductos() {
    return this.#productos;
  }

  calcularSubtotal() {
    return this.#productos.reduce(
      (subtotal, producto) =>
        subtotal + producto.precio * producto.cantidad,
      0
    );
  }

  calcularTotal(descuento = 0) {
    this.#validarDescuento(descuento);

    const subtotal = this.calcularSubtotal();
    const valorDescuento = subtotal * (descuento / 100);

    return subtotal - valorDescuento;
  }

  actualizarCantidad(id, cantidad) {
    const indice = this.#buscarIndiceProducto(id);

    this.#validarCantidad(cantidad);

    this.#productos[indice].cantidad = cantidad;
  }

  eliminarProducto(id) {
    const indice = this.#buscarIndiceProducto(id);

    this.#productos.splice(indice, 1);
  }

}
