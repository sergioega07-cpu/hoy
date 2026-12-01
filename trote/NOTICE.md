# Trote · vdot

- Upstream: [ZacBlanco/vdot](https://github.com/ZacBlanco/vdot) (GPL-3.0).
- Calculadora estática embebida en Templo (`trote/`): form + `tables.js` + Bootstrap 5.1.3 vendored.
- Cambios Templo (solo presentación): `index.html` reorganizado en tarjetas y en español, `templo-theme.css` (estética Templo, ya no usa `bootstrap.min.css`), `templo-trote.js` (muestra `00:04:32.00` como `4:32`, `N/A` como `—`, copia tiempos a la tarjeta de objetivos y recalcula al cambiar la prueba si hay tiempo escrito). `tables.js` sin cambios. Sin inventar marcas ni UI de bitácora.
- vdot **no** registra sesiones de entrenamiento; solo guarda el último VDOT en `localStorage` (`vdot`).
