import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { calcularTotal, type ItemCarrito } from "../calcularTotal";

interface DatosPrueba {
  carritoVacio: ItemCarrito[];
  productoConDescuento: ItemCarrito[];
  cantidadNegativa: ItemCarrito[];
}

const rutaDatos = resolve(
  dirname(fileURLToPath(import.meta.url)),
  "../../../../api/datos-prueba/carrito.json",
);

const datos = JSON.parse(readFileSync(rutaDatos, "utf8")) as DatosPrueba;

describe("calcularTotal", () => {
  it("devuelve 0 cuando el carrito está vacío", () => {
    expect(calcularTotal(datos.carritoVacio)).toBe(0);
  });

  it("aplica el descuento de un producto y redondea a 2 decimales", () => {
    expect(calcularTotal(datos.productoConDescuento)).toBe(180);
  });

  it("lanza un error si la cantidad es negativa", () => {
    expect(() => calcularTotal(datos.cantidadNegativa)).toThrow(
      "Cantidad inválida",
    );
  });
});
