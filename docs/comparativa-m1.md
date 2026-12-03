# Comparativa M1 · calcularTotal

## Herramientas usadas

- Herramienta A: Cursor (rama `tareaConCursor`).
- Herramienta B:

## Comparación

| Criterio | Herramienta A | Herramienta B |
|---|---|---|
| Tiempo hasta una versión aceptable | 79 segundos, desde el inicio de la implementación hasta que `npm test` pasó (3 tests). | |
| Correcciones necesarias | Ninguna sobre el código. El primer resultado pasó los tests y no hubo un pedido de cambio. | |
| Tests (¿pasan? ¿cubren casos borde?) | 3/3 en verde. Leen los tres casos de `api/datos-prueba/carrito.json`: carrito vacío → 0, un producto con descuento 0.1 → 180, cantidad negativa → `"Cantidad inválida"`. El 180 ya es entero, así que ese assert no exige redondear centavos. | |
| Fidelidad a AGENTS.md | TypeScript estricto, sin `any`. Tests en `web/src/carrito/test`. Commit Conventional (`feat:`). Avisó que Vitest era una dependencia pedida por el prompt. No tocó `.env` ni una base de datos. | |

## Qué acepté, qué corregí y por qué

Acepté la versión de Cursor porque cumplía el contrato: la función en `web/src/carrito/calcularTotal.ts`, los tres tests pedidos, el JSON de prueba dentro de `api` y ninguna conexión a una base de datos. Los tests pasaron a la primera, así que no corregí código.

Herramienta B:

## Un caso borde que el prompt no contemplaba

El prompt pidió redondear a 2 decimales y no dio un importe con fracciones de centavo. Con `{ precio: 1.005, cantidad: 1 }`, el redondeo de esta implementación (`Math.round(total * 100) / 100`) devuelve `1`: en JavaScript `1.005 * 100` vale `100.49999999999999`. El único assert numérico de los tests es `180`, que ya es entero, así que ese caso no queda cubierto.

## Para qué tarea usaría cada herramienta

Usaría Cursor cuando la consigna está cerrada: tests nombrados, Conventional Commits y un `npm test` que se pueda instalar y correr.

Herramienta B:
