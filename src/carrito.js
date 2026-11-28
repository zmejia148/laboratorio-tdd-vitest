
export class Carrito {

  #productos;

  constructor() {
    this.#productos = [];
  }

  agregarProducto(producto) {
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
    const subtotal = this.calcularSubtotal();
    const valorDescuento = subtotal * (descuento / 100);

    return subtotal - valorDescuento;
  }

  actualizarCantidad(id, cantidad) {
    // Funcionalidad pendiente de implementación.
  }

  eliminarProducto(id) {
    // Funcionalidad pendiente de implementación.
  }

}

