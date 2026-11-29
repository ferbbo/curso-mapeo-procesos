# Del mapa al piloto

Curso web para mapear los procesos de una empresa y decidir qué automatizar con software o con inteligencia artificial.

**Sitio:** https://ferbbo.github.io/curso-mapeo-procesos/

## Qué incluye

- **Un método de 8 pasos** en tres fases (entender, decidir, construir), con un entregable por paso.
- **14 módulos** con ejemplos, diagramas, ejercicios y preguntas de comprobación.
- **Un caso de punta a punta:** Circuito, una tienda en línea ficticia.
- **Herramientas en el navegador:** ficha de proceso con métricas y diagrama, escalera de soluciones, matriz de oportunidades con retorno, banco de preguntas.
- **Plantillas** en Markdown y CSV, y prompts para acelerar el diagnóstico.
- **La investigación** que sostiene el contenido, con fuentes: [`docs/investigacion/`](docs/investigacion/).

## El método

| Fase | Paso | Entregable |
|---|---|---|
| Entender | 1. Encuadrar | Acta de alcance y plan de entrevistas |
| Entender | 2. Inventariar | Inventario de procesos y de sistemas |
| Entender | 3. Descubrir | Ficha de proceso y mapa del estado actual |
| Entender | 4. Medir | Línea base y semáforo de datos |
| Decidir | 5. Cuestionar | Proceso simplificado |
| Decidir | 6. Clasificar | Oportunidades con su tipo de solución |
| Decidir | 7. Priorizar | Matriz, caso de negocio y lista de «no hacer» |
| Construir | 8. Diseñar y pilotar | Ficha de automatización, piloto y guía de operación |

## Trabajar en el curso

No hay dependencias. Hace falta Node 20 o superior.

```bash
node build.mjs              # genera dist/
node build.mjs --estricto   # además falla si el contenido rompe la guía
npx serve dist              # o cualquier servidor de archivos estáticos
```

Revisión en navegador (necesita Playwright instalado en el equipo):

```bash
node scripts/revisar.mjs            # errores de consola, diagramas, desborde en móvil
node scripts/revisar.mjs capturas   # además guarda capturas a 1440 y 390 px
```

### Estructura

```
src/modulos/     Un archivo por módulo (fragmento HTML con un bloque <!--meta … -->)
src/paginas/     Inicio, herramientas, glosario y fuentes
src/data/        Banco de preguntas, prompts y glosario (JSON)
src/assets/      Estilos, JavaScript, fuentes y Mermaid
plantillas/      Plantillas descargables
docs/            Plan de implementación, guía de contenido, caso e investigación
```

Para escribir o corregir un módulo, lee primero [`docs/GUIA-DE-CONTENIDO.md`](docs/GUIA-DE-CONTENIDO.md): define el formato, los componentes permitidos y las reglas de rigor (cada dato con su fuente; lo no verificado no se afirma).

## Publicación

Cada push a `main` ejecuta [`.github/workflows/publicar.yml`](.github/workflows/publicar.yml), que genera el sitio y lo sube a la rama `gh-pages`.

GitHub Pages sirve esa rama (**Settings → Pages → Source: Deploy from a branch → `gh-pages` / `(root)`**). Si el sitio deja de actualizarse, revisa ahí que la fuente siga siendo esa rama.

## Vigencia

Precios, productos y disponibilidad de API se verificaron el 29 de noviembre de 2026. La página [Fuentes e investigación](https://ferbbo.github.io/curso-mapeo-procesos/fuentes.html) lista lo que quedó sin confirmar.

## Licencias de terceros

- Tipografías [Bricolage Grotesque](https://github.com/ateliertriay/bricolage) y [Literata](https://github.com/googlefonts/literata): SIL Open Font License 1.1.
- [Mermaid](https://github.com/mermaid-js/mermaid): licencia MIT.

Los textos de las licencias están en `src/assets/fonts/` y `src/assets/vendor/`.
