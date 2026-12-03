/**
 * Representa un producto dentro del carrito de compras.
 */
export interface ItemCarrito {
  /** Precio unitario del producto. */
  precio: number;
  /** Cantidad de unidades del producto. */
  cantidad: number;
  /** Descuento opcional expresado como fracción entre 0 y 1. */
  descuento?: number;
}

/**
 * Calcula el importe total de una lista de items del carrito,
 * aplicando los descuentos individuales y redondeando a 2 decimales.
 *
 * @param items Lista de productos en el carrito.
 * @returns Total acumulado redondeado a 2 decimales.
 * @throws {Error} Si algún item posee una cantidad negativa ("Cantidad inválida").
 */
export function calcularTotal(items: readonly ItemCarrito[]): number {
  let total = 0;

  for (const item of items) {
    if (item.cantidad < 0) {
      throw new Error('Cantidad inválida');
    }

    const descuento = item.descuento ?? 0;
    total += item.precio * item.cantidad * (1 - descuento);
  }

  return Math.round((total + Number.EPSILON) * 100) / 100;
}
