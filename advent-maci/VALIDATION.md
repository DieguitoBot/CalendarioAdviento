# Validación y pendientes de entrega

## Ejecutado satisfactoriamente

- Inspección de todos los documentos de `design/`, del árbol del proyecto y de las ilustraciones originales mediante una hoja de contacto.
- Auditoría de 130 rutas: todos los archivos existen, pesos iguales al manifiesto, SVG con viewBox coherente, cero duplicados SHA-256. Originales preservados (752 836 bytes).
- Inspección con Pillow de dimensiones y modos de las imágenes WebP: héroes y fondos RGB; los seis personajes RGBA. Coinciden con la entrega.
- **18 comprobaciones de lógica** con Node y un compilador TypeScript local: 24 días únicos, bloqueo antes del inicio, ambos lados de medianoche en Lima para días 1/2/8/12/24, diferencia UTC/Lima, fechas anteriores y futuras, disponibilidad el 24 y después de diciembre, contadores, persistencia de progreso y decoración y tolerancia a almacenamiento corrupto/deshabilitado. Informe en `reports/offline-logic.txt`; runner reproducible en `scripts/check-offline.cjs`.
- Revisión semántica de los archivos fuente con TypeScript 6.0.3 disponible en el equipo: sin errores. Usó tipos React obtenidos de la caché y declaraciones temporales de las interfaces de Vite/Lucide. **No equivale al build del proyecto con sus dependencias exactas.**
- Ensamblado temporal con esbuild y un runtime React 19.2 local para intentar la revisión. Se descartó ese ensamblado: carecía de las fuentes y del paquete Lucide reales y no podía iniciarse el navegador. No se entrega como build de producción.

## Intentado y bloqueado por el entorno

| Comando o verificación | Resultado real |
| --- | --- |
| `npm install` | Sin red; no se puede resolver `registry.npmjs.org`. Instalación interrumpida; no se generó lockfile. |
| `npm run build` | `tsc: not found` porque no se instalaron las dependencias. |
| `npm test` | `vitest: not found`. La suite Vitest está escrita pero no ejecutada. |
| `npm run test:e2e` | `playwright: not found` en el proyecto. Se recuperó Playwright en un directorio temporal desde caché para comprobar el navegador. |
| Servidor local para vista de revisión | El sandbox rechaza crear el socket (`Operation not permitted`). |
| Chromium/Brave con Playwright local | El sandbox rechaza `setsockopt` de crashpad; el navegador termina con SIGTRAP. |
| Capturas y revisión visual | No realizadas: navegador y servidor bloqueados. |

No se solicitó una elevación de sandbox: la política de esta sesión la rechaza automáticamente. Se informó de las restricciones y se pidió acceso de red o dependencias locales mediante una consulta, sin detener el trabajo independiente.

## Cobertura preparada, aún sin resultado de navegador

La suite Playwright comprueba apertura/omisión de la entrada, bloqueo amable, desbloqueo en Lima, progreso real, recarga, cartas, Escape/foco, flores, jardín, deseo local, puzzle, aventura táctil/teclado, decoración persistente, orden de constelaciones, ausencia de autoplay, controles musicales, descarga de tarjeta, recorrido por los 24 días, consola y peticiones, movimiento reducido, fin de diciembre y cuatro tamaños responsive. El pase contra producción comprueba que la simulación de fechas no esté habilitada.

No se afirma que la consola esté libre de errores, que no haya desbordamiento horizontal ni que la accesibilidad esté validada en un dispositivo: esas comprobaciones necesitan la ejecución del navegador.

## Limitaciones de contenido conocidas

- Faltan las 29 ilustraciones raster ya catalogadas por Antigravity. Se usan composiciones con los originales existentes; taza y frasco están dibujados con CSS. No hay placeholders ni imágenes de stock.
- El abrazo usa el corazón de peluche existente, no una ilustración nueva de oso.
- El calendario usa seis formas de regalos con pequeñas variaciones de colocación; no incluye una séptima forma independiente de adorno como puerta.
- Las canciones comerciales tienen enlaces externos. La música interna es una composición sintetizada original; no se incluyen grabaciones ni portadas comerciales.
- No hay fotografías reales suministradas. El álbum lo indica y admite configuración posterior.
- La tarjeta descargable es un archivo HTML con la carta y estilos integrados, no un PNG ni un PDF.
- Datos locales sin sincronización; borrar el almacenamiento borra los recuerdos del navegador.

## Condición antes de compartir

Habilitar las dependencias y la ejecución local, ejecutar instalación, Vitest, Playwright y build; inspeccionar las capturas y corregir los problemas observados. Verificar los enlaces musicales desde la región prevista. Solo entonces considerar la aplicación revisada y preparada para publicación. **No hay despliegue ni push realizados.**

## Publicación solicitada posteriormente

Se añadió el workflow `.github/workflows/pages.yml` en la raíz del repositorio. Ejecuta auditoría, Vitest, build y Playwright contra producción antes de publicar. Las comprobaciones de este documento describen la validación local inicial; los resultados posteriores y sus capturas se consultan en GitHub Actions, en el artefacto `validacion-calendario`.

## Resultados remotos y personalización

La ejecución de Actions del commit `63bd6411af29352e5e20359732357e5103667605` superó instalación, auditoría, pruebas unitarias, compilación, las 21 pruebas de navegador y despliegue en Pages. Se corrigió el ciclo de foco del modal detectado en la primera ejecución. Esto resuelve la limitación de ejecución local para esa versión; las capturas se generan como artefactos remotos, sin que se afirme una inspección visual manual local.

La extensión multimedia añade configuración de 24 días, validación de rutas y autorizaciones, reproductores sin autoplay, coordinación de audio, galería Polaroid y pruebas adicionales. No cambia las claves de LocalStorage. Su estado posterior se consulta en el workflow del commit correspondiente. No se añadieron fotos, videos, audios o cartas personales reales.

## Álbum de Navidad · 24 de diciembre de 2026

Validación local de la nueva versión con las dependencias reales y Chromium. Estos resultados actualizan las restricciones históricas descritas arriba:

- Se incorporaron las seis fotos proporcionadas por el propietario, con sus bytes originales intactos (750 682 bytes en total). La selfie se orienta visualmente con CSS, sin modificar el archivo.
- `npm run validate:personal`, `npm run audit:assets` y `npm run build`: correctos. Las 130 ilustraciones originales siguen intactas; las 29 ilustraciones opcionales pendientes siguen usando sus alternativas existentes.
- `npm test`: **30 pruebas superadas**.
- `PRODUCTION_TEST=1 npm run test:e2e`: **30 pruebas superadas** contra el sitio compilado.
- Inspección visual de las capturas del álbum en móvil y escritorio y de la selfie corregida. Sin desbordamiento a 360, 390, 768 y 1440 px; fotos completas con `object-fit: contain`.
- Comprobadas las seis fotos, navegación circular, miniaturas, teclado, cambios rápidos, deslizamiento horizontal, desplazamiento vertical, recuperación ante un archivo que falla, movimiento reducido, Escape y restitución del foco, así como la descarga de la tarjeta.
- El lockfile queda versionado. Los originales de `Fotos/` y las capturas generadas permanecen locales; las seis copias publicadas se declaran individualmente en `personal.json`.

Las capturas se regeneran con Playwright y se conservan en el artefacto de Actions. La comprobación local utiliza Chromium con tamaños móviles; no equivale a probar un teléfono físico o Safari.

## Postal personal y escenario del día 24

La tarjeta HTML fue sustituida por una postal PNG generada a partir de `Maci.jpeg`, con dedicatoria y caligrafía. El final ahora incluye una entrada con retrato, apertura con corazones, partículas ambientales con pausa y pestañas para la dedicatoria y los recuerdos. Se conserva el álbum de seis fotos.
