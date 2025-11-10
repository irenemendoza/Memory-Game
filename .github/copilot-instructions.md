# Copilot Instructions for AI Agents

## Arquitectura y Componentes Clave
- El proyecto es un juego de parejas de colores implementado en JavaScript, usando Vite para desarrollo y empaquetado.
- La lógica principal está en `src/clases/Game.js` y `src/clases/Box.js`.
  - `Game` gestiona la cuadrícula, crea las cajas y controla la lógica de emparejamiento.
  - `Box` representa cada caja individual, maneja su estado y eventos de clic.
- Los colores se generan aleatoriamente y se distribuyen en pares usando la función `shuffle` de `src/utils/utils.js`.
- El punto de entrada es `src/main.js`, que inicializa el juego y solicita al usuario el tamaño de la cuadrícula.
- El HTML principal está en `index.html`, con el área de juego en el elemento `<section id="game">`.

## Flujos de Desarrollo
- **Desarrollo local:**
  - Usar `npm run dev` para iniciar el servidor Vite.
  - Usar `npm run build` para generar la versión de producción.
  - Usar `npm run preview` para previsualizar el build.
- **No hay tests automatizados ni convenciones de commit documentadas.**

## Convenciones y Patrones Específicos
- Se usan clases ES6 con campos privados (`#campo`) para encapsulación.
- Los eventos de clic en las cajas se gestionan en el método `addEventClick` de `Box`.
- El estado de cada caja se controla con las propiedades `free` y `open`.
- La cuadrícula se pinta dinámicamente usando CSS Grid, configurado en `setCSSTemplate` de `Game`.
- El juego solicita filas y columnas al usuario y valida que el total sea par.
- No hay manejo de estado global ni frameworks adicionales.

## Integraciones y Dependencias
- **Vite** para desarrollo y build.
- **Sass** para estilos, compilado desde `sass/main.scss`.
- No hay dependencias externas para lógica de juego o UI.

## Ejemplo de Flujo de Datos
1. El usuario ingresa filas y columnas.
2. `Game` genera colores y cajas, pinta la cuadrícula.
3. El usuario interactúa con las cajas; la lógica de emparejamiento se ejecuta en `checkOpenBoxes`.

## Archivos Clave
- `src/clases/Game.js`: lógica principal del juego.
- `src/clases/Box.js`: lógica de cada caja.
- `src/utils/utils.js`: utilidades (ej. shuffle).
- `src/main.js`: inicialización.
- `sass/main.scss`: estilos.
- `index.html`: estructura base.

## Recomendaciones para Agentes
- Mantener la encapsulación usando campos privados en clases.
- Seguir el patrón de inicialización desde `main.js`.
- Respetar la estructura de componentes y la separación de lógica entre `Game` y `Box`.
- Usar utilidades existentes para operaciones comunes (ej. shuffle).

---
¿Hay algún aspecto del flujo, arquitectura o convenciones que requiera mayor detalle o aclaración?