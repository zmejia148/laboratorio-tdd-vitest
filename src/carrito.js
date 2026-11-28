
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
    let subtotal = 0;

    for (const producto of this.#productos) {
      subtotal += producto.precio * producto.cantidad;
    }

    return subtotal;
  }

  calcularTotal(descuento = 0) {
    const subtotal = this.calcularSubtotal();
    const valorDescuento = subtotal * (descuento / 100);
    const total = subtotal - valorDescuento;

    return total;
  }

}
