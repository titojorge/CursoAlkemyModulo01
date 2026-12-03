import { describe, expect, it } from 'vitest';
import datosProductos from '../../../api/datos/productos.json';
import { calcularTotal, type ItemCarrito } from '../../src/carrito/calcularTotal';

describe('calcularTotal', () => {
  it('devuelve 0 cuando el carrito está vacío', () => {
    const items: ItemCarrito[] = [];

    expect(calcularTotal(items)).toBe(0);
  });

  it('calcula el total de un producto aplicando su descuento', () => {
    const [productoConDescuento] = datosProductos.productos;

    expect(calcularTotal([productoConDescuento])).toBe(40500);
  });

  it('lanza un error con "Cantidad inválida" si algún item tiene cantidad negativa', () => {
    const [productoBase] = datosProductos.productos;
    const itemInvalido: ItemCarrito = {
      precio: productoBase.precio,
      cantidad: -1,
      descuento: productoBase.descuento,
    };

    expect(() => calcularTotal([itemInvalido])).toThrowError('Cantidad inválida');
  });

  it('calcula el total de los productos de prueba redondeado a 2 decimales', () => {
    const total = calcularTotal(datosProductos.productos);

    expect(total).toBe(57710.97);
  });
});
