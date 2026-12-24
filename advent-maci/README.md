# 24 Days with Maci

Un calendario de Adviento personal, del **1 al 24 de diciembre de 2026**, con 24 experiencias, recursos originales de Antigravity y desbloqueo a medianoche en **America/Lima**. React, TypeScript y Vite; sin servidor, cuentas, analítica ni servicios de pago.

**Estado de entrega:** implementación escrita y comprobaciones de lógica locales superadas. La instalación completa, Vitest, Playwright, capturas y build de Vite siguen pendientes por las restricciones del entorno. Consultar [VALIDATION.md](./VALIDATION.md) antes de desplegar.

## Instalar y ejecutar

Requisitos: Node.js 20.19+ o 22.12+, npm y acceso al registro de npm durante la instalación inicial.

```bash
cd CalendarioAdviento/advent-maci
npm install
npm run dev
```

Abrir la URL que muestra Vite. Las fuentes se sirven desde el propio sitio mediante Fontsource; no se contacta con Google Fonts durante una visita.

```bash
npm run audit:assets
npm test
npx playwright install chromium
npm run test:e2e
npm run build
npm run preview -- --port 4174
```

Si Chromium ya está instalado, puede usarse `BROWSER_PATH=/ruta/al/navegador npm run test:e2e`. Playwright genera capturas reales en `screenshots/` durante las pruebas. No hay capturas de interfaz incluidas todavía; la explicación está en `screenshots/README.md`.

Comprobar también producción contra el servidor de preview (dejarlo ejecutándose en otra terminal):

```bash
E2E_URL=http://127.0.0.1:4174 PRODUCTION_TEST=1 npm run test:e2e
```

Este segundo pase verifica que `?date=2026-12-24` no desbloquea regalos en producción.

## Personalizar sin modificar componentes

Los textos están en `src/content/`. Editar el contenido entre comillas, conservando las comillas y las comas. Para varias líneas, usar `\n\n` dentro del texto.

| Archivo | Contenido editable |
| --- | --- |
| `siteConfig.ts` | Destinataria, firma, año, zona IANA, bienvenida y personaje |
| `letters.ts` | Carta del día 1, día 6 y carta final completa |
| `calendar.ts` | Los 24 títulos, regalos y personajes asociados |
| `music.ts` | Título, artista, enlace oficial y dedicatoria musical |
| `messages.ts` | Corazones, frasco de sonrisas, cualidades y vales |
| `experienceCopy.ts` | Mensajes del ramo, cielo, abrazo, jardín, juego, caja y final |

Para cambiar de destinataria, revisar también las cartas y títulos que incluyen su nombre: se han dejado como texto natural editable, no se sustituyen palabras dentro de una carta automáticamente.

Las fotografías son **opcionales**. Se gestionan exclusivamente desde `src/content/personal.json`, con rutas bajo `assets/personal/photos/`, y requieren autorización expresa de publicación. La [guía de personalización](./PERSONALIZATION.md) contiene los ejemplos completos. Sin fotos, el calendario muestra ilustraciones y las identifica como tales. No se inventan recuerdos ni se añade un editor para visitantes.

## Recursos de Antigravity

`assets/` y `design/` se conservan intactos. El manifiesto registra **130 archivos**, todos presentes, sin duplicados exactos ni diferencias de peso. `npm run audit:assets` regenera `reports/assets-audit.json`.

Siguen pendientes los **29 recursos raster** documentados por Antigravity: 24 postales, 4 personajes y el arte específico del puzzle. La interfaz compone escenas con los seis personajes existentes, regalos SVG, capas florales, árbol y fondos originales. La taza y el frasco se dibujan con CSS en la misma paleta. El abrazo usa el corazón de peluche existente, en lugar de inventar un osito. El final reúne las ilustraciones disponibles y las escenas de bienvenida.

`src/services/assets.ts` resuelve las URL con Vite. Las postales `assets/days/day-01.webp` a `day-24.webp`, cuando se añadan **y se reconstruya el sitio**, se incorporarán a la colección de recuerdos automáticamente. El puzzle también reconoce `assets/interactions/puzzle/puzzle-art-hk-winter.webp`; mientras tanto usa el saludo de Kitty. No es necesario crear archivos de relleno ni pedir imágenes a un servicio externo.

## Música y privacidad

La cajita musical reproduce una breve composición pentatónica original sintetizada con Web Audio. Tiene reproducción, pausa, volumen y silencio; no inicia audio al cargar y se detiene al cerrar el reproductor o al ocultar la pestaña. Las preferencias se guardan, la reproducción activa no se restaura automáticamente.

**From The Start — Laufey** y **seasons — wave to earth** aparecen como dedicatorias con enlaces de Spotify proporcionados en el material original. No se alojan grabaciones comerciales, no hay embeds ni peticiones a Spotify antes de pulsar un enlace. Su disponibilidad regional y los metadatos del playlist original deben revisarse antes de compartir el regalo. El reproductor ambiental no simula reproducir esas canciones.

Progreso, deseo, decoración, volumen y preferencias se guardan exclusivamente en LocalStorage bajo `maci-2026:*` (el prefijo cambia con el año configurado). No hay llamadas de recolección de datos. Limpiar los datos del navegador elimina el progreso; distintos dispositivos y navegadores no se sincronizan. El almacenamiento no es cifrado; el deseo permanece en ese perfil de navegador, no es un mensaje enviado al propietario.

## Calendario y accesibilidad

Cada fecha se calcula usando la zona IANA configurada, independientemente de la zona del visitante. Los días anteriores siguen disponibles; no hay orden obligatorio ni rachas. El progreso solo cuenta regalos abiertos y disponibles para la fecha de referencia.

**La fecha del cliente es una barrera de experiencia, no un mecanismo de seguridad.** Un visitante con conocimientos técnicos puede cambiar su reloj o inspeccionar contenido futuro incluido en un sitio estático. No se incluyen datos sensibles ni secretos. El modo de simulación se elimina de producción con `import.meta.env.DEV`.

En desarrollo puede usarse `/?date=2026-12-20` o el selector al pie. Sin parámetro se usa el reloj real. `App` acepta una función `clock: () => Date` para pruebas; Playwright controla el reloj con `page.clock`.

Los diálogos nativos contienen el foco y permiten Escape; al cerrarlos se devuelve el foco al botón de origen. Hay enlace para saltar al calendario, foco visible, botones con nombres accesibles y estados escritos además del color. Puzzle por intercambio de dos piezas, minijuego con botones y flechas, árbol por selección y colocación: ninguna interacción exige arrastrar o precisión motora. Se respetan `prefers-reduced-motion`, el control ambiental y la visibilidad de la pestaña.

## Desplegar como sitio estático

Después de ejecutar satisfactoriamente **todas las comprobaciones y la revisión visual**:

```bash
npm run build
```

El directorio que se publica es `dist/`. `base: './'` permite alojarlo bajo un subdirectorio, sin router ni reescrituras de SPA.

- **Vercel / Netlify / Cloudflare Pages:** directorio raíz `CalendarioAdviento/advent-maci` si se conecta el repositorio padre; instalación `npm install`, build `npm run build`, salida `dist`.
- **GitHub Pages:** construir con Node 20.19+ y subir el contenido de `dist` mediante una acción de Pages o el procedimiento manual del repositorio. No subir el código fuente como si fuera el resultado compilado.

Se ha añadido un workflow en `../.github/workflows/pages.yml` para publicar con GitHub Actions después de pasar auditoría, pruebas y compilación. El estado efectivo del despliegue se consulta en la pestaña Actions del repositorio.

## Organización

```text
src/content/          Cartas, canciones, configuración y mensajes
src/services/         Fechas, almacenamiento, audio y resolución de recursos
src/hooks/            Persistencia conectada a React
src/components/       Diálogo accesible y reproductor
src/experiences/       Experiencias reutilizables de los 24 días
src/styles/           Paleta, composición, interacciones y responsive
scripts/              Auditoría y comprobación de lógica sin red
tests/                Vitest y navegación Playwright
reports/              Evidencia de las verificaciones realizadas
```

Para una revisión de lógica sin Vitest, `node scripts/check-offline.cjs` utiliza TypeScript instalado localmente. Puede indicarse una instalación alternativa con `TYPESCRIPT_PATH=/ruta/typescript.js`. Esta comprobación ejecuta servicios reales de fechas y almacenamiento con aserciones de Node; **no sustituye** Vitest ni las pruebas en navegador.

## Fotos, videos, audio y cartas de cualquier día

La nueva configuración central es [`src/content/personal.json`](./src/content/personal.json). La [guía detallada de personalización](./PERSONALIZATION.md) explica cómo añadir, reemplazar y retirar recursos, autorizar su publicación y actualizar el regalo durante diciembre sin borrar el progreso. Incluye el álbum del día 24 con seis fotos, dedicatorias, navegación táctil y por teclado y alternativas para contenido que necesite privacidad real.

La edición se realiza exclusivamente desde una cuenta con permiso de escritura en GitHub; la página para visitantes no contiene un administrador ni controles de subida.
