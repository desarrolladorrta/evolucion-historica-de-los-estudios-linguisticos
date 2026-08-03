# Sistema visual del RED

## Concepto

El recurso funciona como un museo-laboratorio de evidencias linguisticas. La cronologia aporta orientacion, pero la comprension surge al abrir fichas, activar cambios, alternar modelos y contrastar preguntas metodologicas.

## Paleta

- Azul mineral profundo (`#071b22`, `#102a32`): estructura, rigor y superficies de laboratorio.
- Papel frio (`#f1f5f3`, `#fbfdfc`): lectura extensa y fichas de catalogo.
- Amarillo archivo (`#f2b134`): acciones, hitos activos y conexiones.
- Verde petroleo (`#08746f`): diagramas, estados y evidencia descriptiva.
- Coral (`#b93f35`, `#ff8f84`): tension conceptual y transformaciones.

## Tipografia

- `Unbounded`: titulos, conceptos y piezas de exhibicion.
- `Figtree`: lectura, navegacion, controles y datos.
- Cursivas editoriales del sistema: titulos de obras y terminos historicos.

## Composicion

- El ancho de contenido principal no supera `1240px`.
- Las secciones alternan lectura clara, demostraciones densas y pausas de sintesis.
- Los bordes finos, rieles y etiquetas de catalogo relacionan los componentes sin convertirlos en tarjetas genericas.
- En movil, las composiciones de dos columnas se apilan y los tableros cronologicos se convierten en recorridos horizontales.

## Interaccion

- Amarillo indica accion o seleccion principal; el estado nunca depende solo del color.
- Las pestanas siguen el patron ARIA y ajustan su orientacion al viewport.
- El cambio fonetico tiene un unico momento animado y una alternativa estable con movimiento reducido.
- El glosario usa dialogos nativos con foco administrado por el navegador.
- La evaluacion ofrece retroalimentacion textual inmediata y un resultado anunciado.

## Accesibilidad

- Contraste WCAG AA, foco visible y enlace para saltar al contenido.
- Menu movil oculto tambien para teclado y tecnologias de asistencia cuando esta cerrado.
- Navegacion completa por teclado, cierre con `Escape` y contencion de foco en el menu movil.
- `prefers-reduced-motion` elimina desplazamientos y animaciones no esenciales.

## Recursos de marca

- Logotipo blanco: `assets/logo-cecar.png`, usado sobre azul profundo.
- Favicon: `assets/favicon.ico`.
