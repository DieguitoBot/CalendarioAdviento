# Codex Handoff — «24 Days with Maci»

> **Proyecto:** `24 Days with Maci`  
> **Título principal:** *Un diciembre especial para ti*  
> **Fechas:** 1 al 24 de diciembre de 2026  
> **Propósito de este documento:** Entregar a Codex toda la dirección artística, tokens, rutas exactas verificadas, dimensiones, guías de composición/animación, correspondencia día a día y estado real de recursos para construir la experiencia web sin improvisar el diseño visual.

---

## 1. Identidad visual y atmósfera

«24 Days with Maci» es un **regalo artesanal convertido en página web moderna**: combina la ternura clásica de **Hello Kitty / Sanrio**, una **Navidad kawaii** en tonos porcelana rosada y cereza, y la calidez táctil de un **scrapbook romántico** (papel de algodón, cartas escritas a mano, lacre de corazón, polaroids y cintas washi).

- **Referencias obligatorias:** Consultar [`ART_DIRECTION.md`](./ART_DIRECTION.md) y [`DESIGN_SYSTEM.md`](./DESIGN_SYSTEM.md).
- **Estilo de ilustración:** Gouache suave y lápices de colores sobre papel de algodón, contornos orgánicos en ciruela oscuro `#651B40` (nunca negro puro `#000000`), sombras suaves y cero brillos 3D plásticos.
- **Regla anti-plantilla:** Evitar cualquier estética de tienda online, dashboard administrativo o degradado estridente. Priorizar respiración visual (`#FFF9FC`), microdetalles hechos con cariño y legibilidad serena.

---

## 2. Paleta cromática obligatoria

| Rol | Hex | Variable CSS sugerida | Uso |
|---|---|---|---|
| Principal (Acento 1) | `#F43EB5` | `--color-pink-ribbon` | Lazos rosas, destellos, detalles alegres |
| Principal (Acento 2) | `#F0389C` | `--color-berry-rose` | Botones suaves, cintas, detalles florales |
| Principal (Acento 3) | `#F1255E` | `--color-strawberry-heart` | Corazones, sellos de lacre, CTA principal |
| Principal (Acento 4) | `#F11737` | `--color-festive-cherry` | Regalos festivos, acentos navideños |
| Principal (Acento 5) | `#EA180B` | `--color-holiday-red` | Lazo clásico de Hello Kitty, regalos icónicos |
| Complementario 1 | `#FFF9FC` | `--color-bg-canvas` | Fondo principal (alta legibilidad) |
| Complementario 2 | `#FFE5EF` | `--color-bg-blush` | Tarjetas suaves, paneles scrapbook |
| Complementario 3 | `#FFFFFF` | `--color-surface-white` | Marcos polaroid, papel carta, nieve |
| Complementario 4 | `#FFD9E8` | `--color-surface-pink` | Bordes suaves, cintas washi, superficies de apoyo |
| Complementario 5 | `#651B40` | `--color-ink-plum` | Tipografía principal, contornos e iconos |

---

## 3. Tipografías recomendadas (SIL Open Font License 1.1)

Solo **3 familias tipográficas** (Google Fonts, soporte completo de español `á é í ó ú ü ñ ¡ ¿`):

1. **Manuscrita elegante (títulos y firmas de cartas):** `Dancing Script` (`600`, `700`)
2. **Redondeada amigable (cuerpo, cartas largas, UI):** `Nunito` (`400`, `500`, `600`, `700`)
3. **Decorativa para números del calendario (`01`–`24`):** `Fraunces` (con eje `SOFT=100`, pesos `600`, `700`; alternativa más redondeada: `Fredoka`)

> **Importante:** Ninguna caja de regalo ni ilustración contiene números incrustados. Todos los números (`01`–`24`) deben renderizarse con HTML + CSS usando `Fraunces` en `#651B40` sobre pequeñas etiquetas/sellos de papel `#FFF9FC`.

---

## 4. Inventario real y ubicación exacta de recursos

Todos los archivos listados a continuación **existen físicamente en `advent-maci/`** y están verificados automáticamente en [`ASSETS_MANIFEST.json`](./ASSETS_MANIFEST.json) (**130 archivos, 735.19 KB en total**).

### 4.1 Hero (`assets/hero/`) — Opacos (WebP)
| Archivo | Dimensiones | Peso aprox. | Zona segura para título |
|---|---:|---:|---|
| `assets/hero/hero-desktop.webp` | `1376×768` (16:9) | 80.8 KB | Mitad izquierda (40–45% despejado en `#FFF9FC`) |
| `assets/hero/hero-mobile.webp` | `768×1376` (9:16) | 76.4 KB | Tercios superiores (36–40% superior despejado en `#FFF9FC`) |

### 4.2 Personajes acompañantes (`assets/characters/`) — Transparentes (WebP RGBA)
| Archivo | Dimensiones | Transparencia | Uso recomendado |
|---|---:|:---:|---|
| `assets/characters/hk-waving.webp` | `641×745` | Sí (alfa WebP) | Bienvenida, saludo inicial, Día 01 |
| `assets/characters/hk-hugging-heart.webp` | `648×768` | Sí (alfa WebP) | Mensajes tiernos, Día 02, Día 11 |
| `assets/characters/hk-giving-gift.webp` | `635×768` | Sí (alfa WebP) | Entregas de regalo, Día 19, Día 22 |
| `assets/characters/hk-holding-letter.webp` | `615×768` | Sí (alfa WebP) | Cartas manuscritas, Día 06, Día 17 |
| `assets/characters/hk-listening-music.webp` | `716×759` | Sí (alfa WebP) | Reproductor musical, Día 03, Día 10 |
| `assets/characters/hk-sleeping-blanket.webp` | `717×718` | Sí (alfa WebP) | Pausa bonita, noche tranquila, Día 08, Día 18 |

*(4 personajes adicionales pendientes por cuota de generación: ver Sección 9.)*

### 4.3 Elementos decorativos (`assets/decorations/`) — Transparentes (SVG)
19 recursos vectoriales escalables (`viewBox="0 0 160 160"`, salvo `fairy-lights.svg` `160×110` y `polaroid-frame.svg` `160×168` con **ventana interior transparente real** mediante `fill-rule="evenodd"`):
- `bow-pink.svg`, `bow-red.svg`, `snowflake.svg`, `heart.svg`, `star.svg`, `candy-cane.svg`, `christmas-branch.svg`, `gingerbread-cookie.svg`, `romantic-envelope.svg`, `heart-wax-seal.svg`, `decorative-ribbon.svg`, `gift-small.svg`, `gift-medium.svg`, `fairy-lights.svg`, `tree-ornament.svg`, `flower-petals.svg`, `polaroid-frame.svg`, `kawaii-sticker.svg`, `gift-tag.svg`.

### 4.4 Cajas del calendario (`assets/gifts/`) — Transparentes (SVG, `200×200`, sin números)
6 variantes × 3 estados alineados (`-closed.svg`, `-open.svg`, `-special.svg` = **18 archivos**):
1. `gift-pink-red-bow-{closed,open,special}.svg`
2. `gift-red-white-bow-{closed,open,special}.svg`
3. `gift-envelope-seal-{closed,open,special}.svg`
4. `gift-christmas-house-{closed,open,special}.svg`
5. `gift-hello-kitty-{closed,open,special}.svg`
6. `gift-stars-snow-{closed,open,special}.svg`

### 4.5 Fondos y texturas (`assets/backgrounds/`) — Opacos suaves (WebP)
| Archivo | Dimensiones | Repetible (tile) | Uso recomendado |
|---|---:|:---:|---|
| `assets/backgrounds/bg-pastel-pink-paper.webp` | `1280×720` | No (`cover`) | Fondo general alternativo o secciones |
| `assets/backgrounds/bg-white-tiny-hearts.webp` | `800×800` | Sí (`repeat`) | Fondo principal de la cuadrícula del calendario |
| `assets/backgrounds/bg-snow-on-pink.webp` | `1280×720` | No (`cover`) | Transiciones invernales y cabecera secundaria |
| `assets/backgrounds/bg-kawaii-christmas-pattern.webp` | `800×800` | Sí (`repeat`) | Papel tapiz sutil en modales/tarjetas |
| `assets/backgrounds/bg-craft-paper.webp` | `1280×720` | No (`cover`) | Textura táctil sutil en tarjetas scrapbook |
| `assets/backgrounds/bg-rosy-starry-night.webp` | `1280×720` | No (`cover`) | Experiencias nocturnas (constelación, cielo de deseos, Días 07, 18, 21) |
| `assets/backgrounds/bg-cozy-christmas-room.webp` | `1280×720` | No (`cover`) | Fondo desenfocado cálido para modales emotivos |
| `assets/backgrounds/bg-handwritten-letter-paper.webp` | `1000×1200` | No (`cover`) | Fondo de cartas manuscritas (Días 01, 06, 17, 24) |

### 4.6 Recursos modulares interactivos (`assets/interactions/`) — 58 SVGs transparentes
Separados en elementos estáticos y móviles dentro de 12 subcarpetas:
- `bouquet/` (7): `bouquet-wrap-back.svg`, `bouquet-wrap-front.svg`, `flower-rose.svg`, `flower-tulip.svg`, `flower-camellia.svg`, `flower-babysbreath.svg`, `heart-pick.svg`
- `constellation/` (4): `star-node-dim.svg`, `star-node-lit.svg`, `shooting-star.svg`, `constellation-heart-guide.svg`
- `envelope/` (6): `envelope-back.svg`, `envelope-front-pocket.svg`, `envelope-flap-closed.svg`, `envelope-flap-open.svg`, `wax-seal.svg`, `letter-insert.svg`
- `music-player/` (5): `retro-player-body.svg`, `vinyl-disc.svg`, `tonearm.svg`, `cassette-reel.svg`, `music-notes.svg`
- `surprise-box/` (3): `box-base.svg`, `box-lid.svg`, `burst-hearts-stars.svg`
- `christmas-tree/` (7): `bare-pink-tree.svg`, `tree-star-topper.svg`, `ornament-heart.svg`, `ornament-bow.svg`, `ornament-bauble.svg`, `ornament-bell.svg`, `garland-lights.svg`
- `puzzle/` (2): `jigsaw-grid-3x3-mask.svg`, `puzzle-frame.svg` *(ver pendiente `puzzle-art-hk-winter.webp`)*
- `garden/` (6): `garden-stage-1-sprout.svg`, `garden-stage-2-buds.svg`, `garden-stage-3-bloom.svg`, `garden-stage-4-magical.svg`, `butterfly.svg`, `watering-can.svg`
- `greeting-card/` (3): `card-cover.svg`, `card-inner-frame.svg`, `card-seal-stamp.svg`
- `memories/` (5): `album-cover.svg`, `polaroid-overlay.svg`, `washi-tape-pink.svg`, `washi-tape-hearts.svg`, `scrapbook-corner.svg`
- `gachapon/` (6): `machine-body.svg`, `machine-knob.svg`, `capsule-pink.svg`, `capsule-red.svg`, `capsule-cream.svg`, `capsule-opened-note.svg`
- `starry-sky/` (4): `wish-star-idle.svg`, `wish-star-active.svg`, `crescent-moon.svg`, `soft-cloud-blush.svg`

### 4.7 Iconos UI (`assets/icons/`) — 16 SVGs transparentes (`24×24`)
`heart.svg`, `star.svg`, `lock.svg`, `unlock.svg`, `play.svg`, `pause.svg`, `volume-on.svg`, `volume-off.svg`, `close.svg`, `arrow-left.svg`, `arrow-right.svg`, `music-note.svg`, `snowflake.svg`, `gift.svg`, `mail.svg`, `sparkles.svg`.

### 4.8 Música (`assets/music/`) y Referencia (`design/references/`)
- `assets/music/playlist.json` y `assets/music/README.md` (16 canciones curadas con enlaces oficiales verificados en Spotify; ver [`MUSIC_CURATION.md`](./MUSIC_CURATION.md)).
- `design/references/master-style-ref.webp` (`1376×768`) — Hoja maestra de referencia para futuras generaciones.

---

## 5. Recomendaciones de composición

1. **Hero adaptable (`<picture>`):**
   - Usar `assets/hero/hero-desktop.webp` en `min-width: 768px` y `assets/hero/hero-mobile.webp` en móvil.
   - En escritorio, alinear el bloque del título **«Un diciembre especial para ti»** + subtítulo **«24 Days with Maci»** + botón suave de entrada en la **mitad izquierda** (`max-width: 44%`, texto en `#651B40`).
   - En móvil, centrar el título en el **tercio superior** (`padding-top: 8vh`), dejando la ilustración de Hello Kitty y el árbol completamente visibles debajo.
2. **Cuadrícula del calendario (1–24):**
   - Sobre fondo `bg-white-tiny-hearts.webp` (`background-repeat: repeat; background-size: 400px`).
   - Alternar las 6 variantes de `assets/gifts/` con ritmo visual orgánico (nunca dos cajas idénticas contiguas), reservando `gift-stars-snow-special.svg` o un marco especial destacado para el **Día 24**.
   - Superponer el número (`01`–`24`) en una pequeña etiqueta colgante o insignia circular (`#FFF9FC` con borde `rgba(101,27,64,0.18)` y tipografía `Fraunces` en `#651B40`), nunca directamente sobre líneas oscuras del lazo.
3. **Tarjetas de sorpresa diaria (modal tipo carta/scrapbook):**
   - Contenedor sobre `bg-craft-paper.webp` (o `bg-handwritten-letter-paper.webp` en días de carta), decorado en esquinas con `memories/washi-tape-pink.svg` o `washi-tape-hearts.svg` rotados `-3deg / +2deg`.
   - Aplicar `filter: drop-shadow(0 5px 8px rgba(101, 27, 64, 0.14))` a los personajes transparentes de `assets/characters/`.

---

## 6. Recomendaciones de animación (CSS / JS)

Curva recomendada global: `cubic-bezier(0.22, 1, 0.36, 1)` y soporte obligatorio para `@media (prefers-reduced-motion: reduce)`.

| Experiencia interactiva | Capas estáticas | Capas móviles y comportamiento sugerido |
|---|---|---|
| **Ramo interactivo** (`bouquet/`) | `bouquet-wrap-back.svg` (z:1) + `bouquet-wrap-front.svg` (z:3) | Flores (`flower-*.svg`, `heart-pick.svg`) en z:2 insertándose con `translateY` + ligera rotación (`-12deg` a `+12deg`) al hacer clic |
| **Constelación** (`constellation/`) | `bg-rosy-starry-night.webp` + `constellation-heart-guide.svg` | Cambiar `star-node-dim.svg` → `star-node-lit.svg` al clicar y trazar líneas SVG animadas (`stroke-dashoffset`); lanzar `shooting-star.svg` al completar |
| **Sobre que se abre** (`envelope/`) | `envelope-back.svg` (z:1) + `envelope-front-pocket.svg` (z:3) | Clic en `wax-seal.svg` (fade+scale) → rotar/intercambiar `envelope-flap-closed.svg` por `envelope-flap-open.svg` → deslizar `letter-insert.svg` hacia arriba (z:2) |
| **Reproductor retro** (`music-player/`) | `retro-player-body.svg` | Al reproducir: girar `vinyl-disc.svg` (`rotate(360deg)` 6s lineal infinito), pivotar `tonearm.svg` `18deg` sobre el disco, flotar `music-notes.svg` |
| **Caja sorpresa** (`surprise-box/`) | `box-base.svg` | Clic: sacudida suave (`240ms`), elevar y rotar `box-lid.svg` (`translateY(-48px) rotate(14deg)`), emerger `burst-hearts-stars.svg` con `scale(0.4 → 1.05 → 1)` |
| **Árbol decorable** (`christmas-tree/`) | `bare-pink-tree.svg` + `garland-lights.svg` | Arrastrar o clicar adornos (`ornament-*.svg`, `tree-star-topper.svg`) para fijarlos en puntos del árbol con suave balanceo pendular (`±4deg`) |
| **Rompecabezas** (`puzzle/`) | `puzzle-frame.svg` | Usar `jigsaw-grid-3x3-mask.svg` como guía/overlay de piezas sobre `puzzle-art-hk-winter.webp` (o temporalmente recorte cuadrado de `hero-desktop.webp`) |
| **Jardín progresivo** (`garden/`) | Contenedor del jardín | Clic en `watering-can.svg` (inclinar `-28deg`) para avanzar `stage-1` → `stage-2` → `stage-3` → `stage-4`; en etapa 4 animar `butterfly.svg` en trayectoria sinusoidal |
| **Tarjeta de felicitación** (`greeting-card/`) | `card-inner-frame.svg` | Perspectiva 3D suave (`rotateY(-165deg)` en `card-cover.svg`) revelando mensaje dedicado y `card-seal-stamp.svg` |
| **Colección de recuerdos** (`memories/`) | `album-cover.svg` | Galería de polaroids usando `polaroid-overlay.svg` (ventana central transparente sobre cada foto/ilustración) fijadas con `washi-tape-*.svg` |
| **Máquina dispensadora** (`gachapon/`) | `machine-body.svg` | Girar `machine-knob.svg` `360deg` (`600ms`), soltar aleatoriamente `capsule-{pink,red,cream}.svg` rebotando al compartimento inferior y abrir `capsule-opened-note.svg` con un mensaje bonito |
| **Cielo de estrellas** (`starry-sky/`) | `bg-rosy-starry-night.webp` + `crescent-moon.svg` + `soft-cloud-blush.svg` | Estrellas seleccionables (`wish-star-idle.svg` ↔ `wish-star-active.svg`) que revelan deseos o razones bonitas al tocarlas |

---

## 7. Correspondencia completa de los 24 días

| Día | Título de la sorpresa | Ilustración objetivo (`assets/days/`) | Fallback temporal (mientras se generan los 24 días) | Caja sugerida (`assets/gifts/`) | Experiencia interactiva sugerida | Canción sugerida (`playlist.json`) |
|---:|---|---|---|---|---|---|
| 01 | El comienzo de diciembre | `day-01.webp` *(pendiente)* | `characters/hk-waving.webp` + `bg-handwritten-letter-paper.webp` | `gift-pink-red-bow` | Sobre de bienvenida (`envelope/`) | `track-01` |
| 02 | Una pequeña razón para sonreír | `day-02.webp` *(pendiente)* | `characters/hk-hugging-heart.webp` + `bg-white-tiny-hearts.webp` | `gift-envelope-seal` | Tarjeta bonita (`greeting-card/`) | `track-02` |
| 03 | Una canción para ti | `day-03.webp` *(pendiente)* | `characters/hk-listening-music.webp` + `bg-pastel-pink-paper.webp` | `gift-hello-kitty` | Reproductor musical (`music-player/`) | `track-03` |
| 04 | Un chocolate caliente | `day-04.webp` *(pendiente)* | `hero/hero-desktop.webp` (detalle) + `bg-snow-on-pink.webp` | `gift-christmas-house` | Nieve suave + nota acogedora | `track-01` |
| 05 | Un ramo especial | `day-05.webp` *(pendiente)* | `characters/hk-giving-gift.webp` + `interactions/bouquet/` | `gift-pink-red-bow` | Ramo interactivo (`bouquet/`) | `track-05` |
| 06 | Una carta inesperada | `day-06.webp` *(pendiente)* | `characters/hk-holding-letter.webp` + `bg-handwritten-letter-paper.webp` | `gift-envelope-seal` | Sobre que se abre (`envelope/`) | `track-04` |
| 07 | Un cielo de estrellas | `day-07.webp` *(pendiente)* | `bg-rosy-starry-night.webp` + `interactions/starry-sky/` | `gift-stars-snow` | Cielo seleccionable (`starry-sky/`) | `track-07` |
| 08 | Una pausa bonita | `day-08.webp` *(pendiente)* | `characters/hk-sleeping-blanket.webp` + `bg-craft-paper.webp` | `gift-red-white-bow` | Respiro guiado + nota de calma | `track-09` |
| 09 | Un pequeño deseo | `day-09.webp` *(pendiente)* | `bg-rosy-starry-night.webp` + `constellation/shooting-star.svg` | `gift-stars-snow` | Pedir un deseo (`starry-sky/`) | `track-15` |
| 10 | Una canción que me recuerda a ti | `day-10.webp` *(pendiente)* | `characters/hk-listening-music.webp` + `interactions/music-player/` | `gift-hello-kitty` | Reproductor retro (`music-player/`) | `track-06` |
| 11 | Un abrazo virtual | `day-11.webp` *(pendiente)* | `characters/hk-hugging-heart.webp` + `bg-pastel-pink-paper.webp` | `gift-pink-red-bow` | Botón de abrazo con corazones | `track-09` |
| 12 | La mitad del camino | `day-12.webp` *(pendiente)* | `characters/hk-giving-gift.webp` + `interactions/surprise-box/` | `gift-red-white-bow` | Caja sorpresa (`surprise-box/`) | `track-02` |
| 13 | Un jardín para ti | `day-13.webp` *(pendiente)* | `interactions/garden/` + `bg-white-tiny-hearts.webp` | `gift-christmas-house` | Jardín progresivo (`garden/`) | `track-05` |
| 14 | Una fotografía imaginaria | `day-14.webp` *(pendiente)* | `interactions/memories/polaroid-overlay.svg` + `hero-mobile.webp` | `gift-envelope-seal` | Polaroid instantánea (`memories/`) | `track-06` |
| 15 | Un día para recordar | `day-15.webp` *(pendiente)* | `interactions/memories/album-cover.svg` + `bg-craft-paper.webp` | `gift-hello-kitty` | Colección de recuerdos (`memories/`) | `track-03` |
| 16 | Una pequeña aventura | `day-16.webp` *(pendiente)* | `interactions/puzzle/` + `hero-desktop.webp` (recorte 1:1) | `gift-christmas-house` | Rompecabezas 3×3 (`puzzle/`) | `track-12` |
| 17 | Algo bonito de ti | `day-17.webp` *(pendiente)* | `characters/hk-holding-letter.webp` + `interactions/gachapon/` | `gift-pink-red-bow` | Dispensador de mensajes (`gachapon/`) | `track-04` |
| 18 | Una noche tranquila | `day-18.webp` *(pendiente)* | `characters/hk-sleeping-blanket.webp` + `bg-rosy-starry-night.webp` | `gift-stars-snow` | Ventana lunar + música suave | `track-08` |
| 19 | Un regalo inesperado | `day-19.webp` *(pendiente)* | `characters/hk-giving-gift.webp` + `interactions/surprise-box/` | `gift-red-white-bow` | Caja sorpresa (`surprise-box/`) | `track-10` |
| 20 | Un árbol lleno de deseos | `day-20.webp` *(pendiente)* | `interactions/christmas-tree/bare-pink-tree.svg` | `gift-christmas-house` | Árbol decorable (`christmas-tree/`) | `track-12` |
| 21 | Un pequeño universo | `day-21.webp` *(pendiente)* | `bg-rosy-starry-night.webp` + `interactions/constellation/` | `gift-stars-snow` | Constelación interactiva (`constellation/`) | `track-07` |
| 22 | Ya casi es Navidad | `day-22.webp` *(pendiente)* | `hero/hero-desktop.webp` + `bg-cozy-christmas-room.webp` | `gift-red-white-bow` | Tarjeta de víspera (`greeting-card/`) | `track-01` |
| 23 | Una última espera | `day-23.webp` *(pendiente)* | `gifts/gift-stars-snow-special.svg` + `bg-snow-on-pink.webp` | `gift-hello-kitty` | Cuenta regresiva al Día 24 | `track-13` |
| **24** | **El regalo final** | **`day-24.webp`** *(pendiente — clímax)* | `hero/hero-desktop.webp` + `envelope/` + `greeting-card/` | **`gift-stars-snow-special`** *(destacada)* | Carta final especial + ramo + confeti | `track-11` / `track-16` |

---

## 8. Limitaciones encontradas

1. **Límite temporal de cuota en generación de imágenes (`HTTP 429 RESOURCE_EXHAUSTED`):**
   - Tras generar con éxito la hoja maestra (`master-style-ref.webp`), ambas versiones del hero (`hero-desktop.webp`, `hero-mobile.webp`) y 6 personajes acompañantes transparentes, el servicio de generación de imágenes agotó temporalmente la cuota del modelo (reinicio aproximado en ~5 horas).
   - **Decisión de calidad:** En lugar de rellenar `assets/days/` con marcadores genéricos o imágenes inconsistentes, se optó por **no inventar archivos** y dejar esos 29 recursos raster claramente catalogados como pendientes con prompts individuales listos para ejecutar tras el reinicio de cuota.
   - **Solución inmediata para elementos vectoriales y texturas:** Los 19 elementos decorativos, las 18 cajas de calendario (6 variantes × 3 estados), los 58 recursos modulares interactivos, los 16 iconos UI y los 8 fondos de papel artesanal WebP sí están 100% creados, optimizados y listos para producción.
2. **Derechos de autor de música:** No se incluyen archivos de audio comerciales; se provee `assets/music/playlist.json` con enlaces oficiales de Spotify y guía de integración mediante embeds oficiales.

---

## 9. Recursos pendientes de generación (29 ilustraciones raster)

Todos los prompts exactos, especificaciones de encuadre y referencias obligatorias (`design/references/master-style-ref.webp` y `assets/hero/hero-desktop.webp`) se encuentran en **[`PENDING_PROMPTS.md`](./PENDING_PROMPTS.md)**:

- **4 personajes acompañantes (`assets/characters/`):** `hk-holding-star.webp`, `hk-celebrating-confetti.webp`, `hk-drinking-cocoa.webp`, `hk-christmas-outfit.webp`.
- **24 ilustraciones diarias (`assets/days/`):** `day-01.webp` hasta `day-24.webp` (con el Día 24 en formato destacado de clímax).
- **1 ilustración cuadrada para el rompecabezas (`assets/interactions/puzzle/`):** `puzzle-art-hk-winter.webp`.

> **Recomendación para Codex:** Implementa los componentes leyendo las rutas desde `design/ASSETS_MANIFEST.json` y añadiendo un *fallback* automático limpio (ver tabla de la Sección 7) cuando un archivo de `assets/days/` aún no exista. Así, en cuanto se generen las 29 imágenes restantes y se copien en sus rutas definitivas, la aplicación las mostrará automáticamente sin cambiar código.
