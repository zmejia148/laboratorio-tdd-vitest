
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
    const indice = this.#productos.findIndex(
      producto => producto.id === id
    );

    if (indice === -1) {
      throw new Error('Producto no encontrado');
    }

    this.#productos[indice].cantidad = cantidad;
  }

  eliminarProducto(id) {
    const indice = this.#productos.findIndex(
      producto => producto.id === id
    );

    if (indice === -1) {
      throw new Error('Producto no encontrado');
    }

    this.#productos.splice(indice, 1);
  }

}
