/** Ítem del carrito. `descuento`, si viene, es una fracción entre 0 y 1. */
export interface ItemCarrito {
  precio: number;
  cantidad: number;
  descuento?: number;
}

/**
 * Calcula el total del carrito.
 *
 * Cada ítem aporta `precio * cantidad * (1 - descuento)` (sin descuento, la
 * fracción es 0). La suma se redondea una sola vez, a 2 decimales.
 *
 * @throws Error con el mensaje "Cantidad inválida" si alguna cantidad es negativa.
 */
export function calcularTotal(items: readonly ItemCarrito[]): number {
  for (const item of items) {
    if (item.cantidad < 0) {
      throw new Error("Cantidad inválida");
    }
  }

  const suma = items.reduce((acumulado, item) => {
    const descuento = item.descuento ?? 0;
    return acumulado + item.precio * item.cantidad * (1 - descuento);
  }, 0);

  return Math.round(suma * 100) / 100;
}
