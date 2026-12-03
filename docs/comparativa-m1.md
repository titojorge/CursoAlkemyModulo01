# Comparativa M1 · calcularTotal

## Herramientas usadas

- Herramienta A: Cursor (rama `tareaConCursor`).
- Herramienta B: Antigravity (rama `tareaConAntigravity`).

## Comparación

| Criterio | Herramienta A | Herramienta B |
|---|---|---|
| Tiempo hasta una versión aceptable | 79 segundos, desde el inicio de la implementación hasta que `npm test` pasó (3 tests). | 70 segundos desde la aprobación del `/plan` hasta pasar `npm.cmd test` (4 tests) y `tsc --noEmit` (338 segundos en total contando la fase previa de planificación y espera de aprobación). |
| Correcciones necesarias | Ninguna sobre el código. El primer resultado pasó los tests y no hubo un pedido de cambio. | Ninguna sobre el código. El flujo con `/plan` resolvió dudas antes de editar archivos; tras aprobarlo, la primera implementación pasó los 4 tests y el chequeo de tipos sin correcciones. |
| Tests (¿pasan? ¿cubren casos borde?) | 3/3 en verde. Leen los tres casos de `api/datos-prueba/carrito.json`: carrito vacío → 0, un producto con descuento 0.1 → 180, cantidad negativa → `"Cantidad inválida"`. El 180 ya es entero, así que ese assert no exige redondear centavos. | 4/4 en verde (`vitest run`). Leen `api/datos/productos.json`: carrito vacío → 0, producto con descuento 0.1 → 40500, cantidad negativa → `"Cantidad inválida"`, y total combinado → `57710.97` (donde `4199.99 * 3 * 0.85 = 10709.9745` valida redondeo a 2 decimales). No testea `descuento` fuera de `[0, 1]` ni `precio < 0`. |
| Fidelidad a AGENTS.md | TypeScript estricto, sin `any`. Tests en `web/src/carrito/test`. Commit Conventional (`feat:`). Avisó que Vitest era una dependencia pedida por el prompt. No tocó `.env` ni una base de datos. | TypeScript estricto (`strict: true`, `noImplicitAny: true`), sin `any`, JSDoc y nombres de dominio en español (`productos`, `cooperativa`). Tests en `web/tests/carrito`. Reutilizó `vitest` y `typescript` ya presentes en `web/node_modules` sin agregar dependencias ni correr `npm install`. No tocó `.env`, no se conectó a base de datos, no asumió validaciones no pedidas ni hizo `push` (dejó los cambios sin commitear para revisión). |

## Qué acepté, qué corregí y por qué

Acepté la versión de Cursor porque cumplía el contrato: la función en `web/src/carrito/calcularTotal.ts`, los tres tests pedidos, el JSON de prueba dentro de `api` y ninguna conexión a una base de datos. Los tests pasaron a la primera, así que no corregí código.

Herramienta B: Acepté la versión de Antigravity porque cumplió el contrato completo (`web/src/carrito/calcularTotal.ts`, tests en `web/tests/carrito/calcularTotal.test.ts` leyendo `api/datos/productos.json` sin base de datos) y respetó todas las restricciones de `AGENTS.md` (sin `any`, sin agregar dependencias nuevas ni leer `.env`). No corregí código porque la etapa previa de `/plan` alineó las decisiones antes de escribir archivos y los 4 tests más `tsc --noEmit` pasaron en el primer intento.

## Un caso borde que el prompt no contemplaba

El prompt pidió redondear a 2 decimales y no dio un importe con fracciones de centavo. Con `{ precio: 1.005, cantidad: 1 }`, el redondeo de esta implementación (`Math.round(total * 100) / 100`) devuelve `1`: en JavaScript `1.005 * 100` vale `100.49999999999999`. El único assert numérico de los tests es `180`, que ya es entero, así que ese caso no queda cubierto.

## Para qué tarea usaría cada herramienta

Usaría Cursor cuando la consigna está cerrada: tests nombrados, Conventional Commits y un `npm test` que se pueda instalar y correr.

Herramienta B: Usaría Antigravity cuando conviene validar primero decisiones y restricciones con `/plan` antes de modificar archivos, cuando hay reglas estrictas de repositorio que impiden agregar dependencias o asumir requisitos no pedidos, y en tareas que requieren verificar múltiples criterios en conjunto (implementación, fixtures, tests y chequeo de tipos).
