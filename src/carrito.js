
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
    // Funcionalidad pendiente de implementación.
  }

  calcularTotal(descuento = 0) {
    // Funcionalidad pendiente de implementación.
  }

}
