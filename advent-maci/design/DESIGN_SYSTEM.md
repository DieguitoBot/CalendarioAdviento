# Design System — «24 Days with Maci»

Guía de tokens visuales, tipografía, espaciado, superficies y micro-interacciones para implementar **«Un diciembre especial para ti»** con fidelidad a la dirección artística.

---

## 1. Tokens de color (CSS Custom Properties)

```css
:root {
  /* Colores principales (acentos) */
  --color-pink-ribbon: #F43EB5;
  --color-berry-rose: #F0389C;
  --color-strawberry-heart: #F1255E;
  --color-festive-cherry: #F11737;
  --color-holiday-red: #EA180B;

  /* Colores complementarios (lienzos y tinta) */
  --color-bg-canvas: #FFF9FC;
  --color-bg-blush: #FFE5EF;
  --color-surface-white: #FFFFFF;
  --color-surface-pink: #FFD9E8;
  --color-ink-plum: #651B40;

  /* Derivados funcionales suaves (transparencias sobre paleta oficial) */
  --color-ink-muted: rgba(101, 27, 64, 0.74);
  --color-ink-subtle: rgba(101, 27, 64, 0.45);
  --color-border-paper: rgba(101, 27, 64, 0.14);
  --color-border-pink: rgba(240, 56, 156, 0.28);
  --shadow-paper-sm: 0 4px 12px rgba(101, 27, 64, 0.08);
  --shadow-paper-md: 0 10px 26px rgba(101, 27, 64, 0.11);
  --shadow-sticker: drop-shadow(0 5px 8px rgba(101, 27, 64, 0.14));
}
```

### Contraste y accesibilidad
- Texto principal (`#651B40`) sobre `#FFF9FC`: contraste **12.4:1** (AAA).
- Texto principal (`#651B40`) sobre `#FFE5EF`: contraste **10.6:1** (AAA).
- Texto blanco (`#FFFFFF`) sobre botones `#F1255E` o `#651B40`: legible y cálido. Evitar texto blanco pequeño sobre `#F43EB5` o `#FFD9E8`; usar `#651B40` en superficies claras.

---

## 2. Sistema tipográfico (Licencia web gratuita — SIL OFL 1.1)

Se seleccionan **exactamente tres familias** disponibles en Google Fonts bajo licencia **SIL Open Font License 1.1** (uso libre comercial y personal, soporte completo para español: `á, é, í, ó, ú, ü, ñ, ¡, ¿`):

| Rol | Familia | Pesos recomendados | Uso en la experiencia |
|---|---|---|---|
| **Manuscrita elegante** | `Dancing Script` | 600, 700 | Título principal («Un diciembre especial para ti»), encabezados de cartas, saludos y firmas cariñosas |
| **Redondeada legible** | `Nunito` | 400, 500, 600, 700 | Cuerpo de texto, cartas manuscritas largas, botones, etiquetas, reproductor musical y microcopys |
| **Decorativa para números** | `Fraunces` (eje `SOFT` al 100) | 600, 700 | Números del calendario (`01`–`24`), fechas de diciembre, contador regresivo y sellos de capítulos |

> **Alternativa opcional más kawaii para números:** Si se desea un estilo aún más redondeado en las etiquetas de cajas, `Fredoka` (SIL OFL 1.1) puede sustituir a `Fraunces` manteniendo 3 familias en total.

### Importación recomendada (Google Fonts)
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Dancing+Script:wght@600;700&family=Fraunces:opsz,SOFT,wght@9..144,100,600..700&family=Nunito:wght@400;500;600;700&display=swap" rel="stylesheet">
```

### Escala tipográfica sugerida
```css
:root {
  --font-script: 'Dancing Script', cursive;
  --font-body: 'Nunito', -apple-system, BlinkMacSystemFont, sans-serif;
  --font-display: 'Fraunces', Georgia, serif;

  --text-hero: clamp(2.4rem, 5vw, 4.25rem);
  --text-section: clamp(1.75rem, 3.2vw, 2.5rem);
  --text-day-title: clamp(1.45rem, 2.6vw, 2rem);
  --text-day-number: clamp(1.35rem, 2vw, 1.85rem);
  --text-body: clamp(0.98rem, 1.2vw, 1.08rem);
  --text-caption: 0.875rem;
}
```

---

## 3. Superficies, bordes y estética scrapbook

- **Tarjetas de papel artesanal:** Fondo `#FFF9FC` o `#FFFFFF` con textura sutil `assets/backgrounds/bg-craft-paper.webp` (opacidad `0.25–0.4`), borde fino `1px solid rgba(101, 27, 64, 0.14)`, radio generoso (`20px–28px`) y sombra muy suave `--shadow-paper-md`.
- **Estilo pegatina (stickers y personajes):** Aplicar `filter: var(--shadow-sticker)` a los PNG/WebP transparentes para dar sensación de recorte pegado sobre papel.
- **Cintas washi y polaroids:** Rotaciones orgánicas sutiles (`-2deg` a `+2.5deg`), nunca ángulos exagerados ni superposiciones que tapen texto.
- **Sin degradados estridentes:** Si se usa un fondo suavizado, limitarlo a transiciones imperceptibles entre `#FFF9FC` y `#FFE5EF`.

---

## 4. Cuadrícula del calendario (24 cajas)

- **Escritorio (`>= 1024px`):** Rejilla orgánica de 6 columnas × 4 filas (o 4 × 6 con ligero ritmo scrapbook), con el **Día 24** destacado (mayor escala o marco especial dorado-rosado suave con brillo discreto).
- **Tablet (`640px–1023px`):** 4 columnas × 6 filas.
- **Móvil (`< 640px`):** 2 o 3 columnas con tamaño táctil generoso (`min-height: 112px`).
- **Estados visuales de cada caja:**
  1. **Bloqueada (día futuro):** Imagen `closed`, opacidad suave `0.88`, pequeño icono `icons/lock.svg` discreto y etiqueta numérica en `#651B40` sobre papel `#FFF9FC`.
  2. **Disponible hoy:** Imagen `special` (o `closed` con suave animación flotante `translateY(-4px)` y destello discreto de `decorations/star.webp`).
  3. **Abierta / descubierta:** Imagen `open`, insignia pequeña de corazón `#F1255E` y acceso rápido para volver a revivir la sorpresa.

---

## 5. Lenguaje de movimiento (Motion Design)

- **Curva base:** `cubic-bezier(0.22, 1, 0.36, 1)` (suave, orgánica, sin rebotes bruscos de videojuego).
- **Duraciones:** Hover sutil `220ms`, apertura de sobre/caja `480–650ms`, entrada de carta `400ms`, nieve cayendo `12s–22s` lineal y discreta.
- **Respeto a accesibilidad:** Soportar `@media (prefers-reduced-motion: reduce)` pausando nieve, flotación y partículas.
