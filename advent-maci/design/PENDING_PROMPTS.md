# Pending AI Raster Illustrations & Exact Generation Prompts

Durante la generación de ilustraciones rasterizadas con `image-generator`, el servicio alcanzó temporalmente el límite de cuota del modelo (`HTTP 429 RESOURCE_EXHAUSTED`, reinicio aproximado en ~5 horas) tras completar exitosamente:
- `design/references/master-style-ref.webp` (hoja maestra de consistencia)
- `assets/hero/hero-desktop.webp` y `assets/hero/hero-mobile.webp`
- 6 de los 10 personajes acompañantes transparentes (`hk-waving`, `hk-hugging-heart`, `hk-giving-gift`, `hk-holding-letter`, `hk-listening-music`, `hk-sleeping-blanket`)

Para mantener **honestidad total y consistencia artística absoluta** (sin rellenar con imágenes genéricas o deformadas), las **29 ilustraciones raster pendientes** quedan registradas aquí con sus prompts individuales exactos, calibrados contra las referencias ya generadas.

---

## Plantilla maestra de consistencia (anclar SIEMPRE a estas 2 imágenes)

**Imágenes de referencia obligatorias:**
1. `advent-maci/design/references/master-style-ref.webp`
2. `advent-maci/assets/hero/hero-desktop.webp`

**Bloque de estilo base (incluir al final de cada prompt):**
> Match the EXACT soft handcrafted storybook gouache and colored-pencil kawaii art style, gentle continuous hand-drawn deep plum ink outlines (`#651B40`, never pure black), soft textured cotton-paper grain, pastel-blush & festive-cherry palette (`#FFF9FC`, `#FFE5EF`, `#FFD9E8`, `#FFFFFF`, `#F43EB5`, `#F0389C`, `#F1255E`, `#F11737`, `#EA180B`), and classic Sanrio Hello Kitty proportions (snow-white oval head, rounded ears, tiny vertical dark plum oval eyes, tiny soft pastel-yellow oval nose, 3 whiskers per cheek, NO mouth, plump iconic bow on her left ear / viewer's right, compact cute body). STRICTLY NO text, NO letters, NO numbers, NO watermarks, NO signatures.

---

## A. 4 Personajes acompañantes pendientes (`assets/characters/`, 1:1 transparente)

> *Instrucción técnica:* Generar en 1:1 aislado sobre fondo plano uniforme `#FFF9FC` (sin sombras de suelo, cuerpo completo con margen generoso) y extraer transparencia alfa a WebP (`max_dim=768`, `quality=88`).

1. **`assets/characters/hk-holding-star.webp`**
   - *Prompt:* Standalone full-body character sprite of Hello Kitty lovingly cradling a plump soft glowing pastel-pink-and-cream storybook star in both paws, wearing a cozy blush winter capelet with a red ribbon clasp and her classic holiday-red bow (`#EA180B`) on her left ear. Isolated on flat `#FFF9FC`, closed `#651B40` outline, generous margin.
2. **`assets/characters/hk-celebrating-confetti.webp`**
   - *Prompt:* Standalone full-body character sprite of Hello Kitty joyfully celebrating with both paws raised wearing a tiny pastel-pink-and-red festive ribbon accent, surrounded neatly by a small close cluster of tiny pink and red paper confetti hearts and stars (all well inside frame margins). Isolated on flat `#FFF9FC`, closed `#651B40` outline.
3. **`assets/characters/hk-drinking-cocoa.webp`**
   - *Prompt:* Standalone full-body character sprite of Hello Kitty sitting cozily holding a warm ceramic pastel-pink mug of hot chocolate topped with tiny marshmallows and a little heart on the mug, wearing a thick festive red scarf, cozy blush knit sweater, and red bow on her left ear. Isolated on flat `#FFF9FC`, closed `#651B40` outline.
4. **`assets/characters/hk-christmas-outfit.webp`**
   - *Prompt:* Standalone full-body character sprite of Hello Kitty standing proudly dressed in a kawaii Christmas outfit: cherry-red velvet winter coat (`#F11737`) with fluffy snow-white trim, festive red-and-white Santa hat tilted beside her classic red bow on her left ear, and cute pastel-pink mittens. Isolated on flat `#FFF9FC`, closed `#651B40` outline.

---

## B. 24 Ilustraciones diarias exclusivas (`assets/days/day-01.webp` … `day-24.webp`)

> *Instrucción técnica:* Formato postal horizontal `4:3` full-bleed (sin bordes ni marcos), exportado en WebP (`1024×768` para días 01–23; `1280×960` para el Día 24, `quality=86`). Prohibido cualquier texto o número incluso en calendarios, libretas o sobres.

- **`day-01.webp` — El comienzo de diciembre:** Hello Kitty standing happily in a cozy pastel-pink winter nook, holding a small cream welcome envelope sealed with a tiny red heart wax seal, beside a charming hanging paper wall calendar decorated ONLY with tiny red and pink heart icons (strictly NO numbers or letters) and a pine sprig with pink bows.
- **`day-02.webp` — Una pequeña razón para sonreír:** Hello Kitty standing in a soft rosy winter garden clearing, lovingly hugging a large plump strawberry-pink plush heart (`#F1255E`) against her chest, wearing a blush cable-knit sweater and classic red bow, surrounded by delicate snowflakes and tiny floating hearts.
- **`day-03.webp` — Una canción para ti:** Hello Kitty sitting cozily on a soft pink cushion wearing cute pastel-pink headphones, gently swaying as delicate hand-drawn plum and berry-pink musical notes and tiny hearts float softly through a warm fairy-lit room.
- **`day-04.webp` — Un chocolate caliente:** Cozy intimate winter window scene featuring Hello Kitty wrapped in a thick festive red scarf holding a steaming pastel-pink ceramic mug of hot chocolate with tiny marshmallows, beside a frost-kissed wooden window showing soft pink twilight snow falling outside.
- **`day-05.webp` — Un ramo especial:** Hello Kitty tenderly offering forward a lush handcrafted bouquet of soft pastel-pink roses, berry-rose blossoms, and delicate white baby's breath wrapped in cream kraft paper and tied with a silky holiday-red ribbon bow, against a dreamy blush winter backdrop.
- **`day-06.webp` — Una carta inesperada:** Hello Kitty sitting at a cozy wooden desk bathed in soft fairy-light glow, carefully sealing a delicate cream love-letter envelope with a glossy strawberry-red heart wax seal stamp, surrounded by pastel ribbons and spare pink envelopes (zero text).
- **`day-07.webp` — Un cielo de estrellas:** Hello Kitty wearing a cozy pink winter coat and red scarf sitting peacefully atop a gentle snow-covered pastel hill, gazing up in quiet wonder at a dreamy rosy-plum winter night sky (`#651B40` / `#F0389C`) filled with soft twinkling cream stars.
- **`day-08.webp` — Una pausa bonita:** Hello Kitty resting peacefully curled up among plush pastel-pink and cream pillows wrapped in a soft knitted blush blanket patterned with tiny hearts, eyes gently closed, warm fairy lights twinkling softly behind her.
- **`day-09.webp` — Un pequeño deseo:** Hello Kitty standing on a quiet snowy blush meadow under a soft pastel rosy twilight sky, tenderly cradling a gently glowing plump storybook shooting star with a delicate trail of tiny pink sparkles in both paws.
- **`day-10.webp` — Una canción que me recuerda a ti:** Hello Kitty sitting comfortably on a fluffy blush rug wearing cozy retro pink cushioned headphones plugged into an adorable vintage pastel-pink portable cassette player with tiny heart stickers, delicate floating musical notes and fairy lights nearby.
- **`day-11.webp` — Un abrazo virtual:** Hello Kitty warmly wrapping both arms around a big fluffy cream-and-blush teddy bear plushie wearing a tiny red bow, sitting in a cozy pastel bedroom corner with soft cushions, tiny floating hearts, and gentle warm light.
- **`day-12.webp` — La mitad del camino:** Joyful midpoint winter celebration scene — Hello Kitty cheering with raised paws surrounded by neatly wrapped pastel-pink and cherry-red gifts, twinkling storybook stars, and a gentle shower of tiny pink, red, and white paper confetti hearts.
- **`day-13.webp` — Un jardín para ti:** Hello Kitty standing happily in a magical romantic pastel winter-bloom garden surrounded by blooming soft pink roses, delicate tulips, fluttering pastel-pink butterflies, and tiny discreet floating hearts.
- **`day-14.webp` — Una fotografía imaginaria:** Hello Kitty holding up an adorable pastel-pink instant Polaroid camera decorated with a tiny red heart, with blank Polaroid prints and fluttering pink petals gently floating around her in a snowy fairytale park.
- **`day-15.webp` — Un día para recordar:** Cozy tabletop storybook illustration of an open handmade pastel-pink velvet scrapbook memory album surrounded by blank Polaroid frames, pink satin ribbons, pressed roses, a red wax heart seal, tiny Christmas ornaments, fairy lights, and a miniature Hello Kitty charm tucked beside the pages (strictly NO text).
- **`day-16.webp` — Una pequeña aventura:** Hello Kitty bundled in a festive cherry-red winter capelet and pink mittens walking cheerfully along a cobblestone snowy lane through a charming storybook Christmas village of pastel-blush cottages glowing with warm windows, garlands, and falling snow.
- **`day-17.webp` — Algo bonito de ti:** Hello Kitty sitting cozily by a warm lamp holding a sweet pastel-pink hardcover notebook decorated with tiny embossed strawberry hearts and a red ribbon bookmark (strictly NO text), surrounded by tiny floating hearts.
- **`day-18.webp` — Una noche tranquila:** Hello Kitty sitting serenely on a cushioned pastel window seat next to a charming paned window softly illuminated by a glowing cream crescent moon in a rosy-plum starry winter sky, gentle snow resting on the windowsill.
- **`day-19.webp` — Un regalo inesperado:** Hello Kitty looking delighted as she lifts the ribboned lid off a beautifully wrapped pastel-pink surprise box, from which a magical gentle fountain of floating strawberry hearts, tiny twinkling stars, and delicate ribbons rises into the cozy air.
- **`day-20.webp` — Un árbol lleno de deseos:** Hello Kitty standing on a cute wooden step stool carefully hanging a glowing heart ornament onto a tall, fluffy pastel-pink snow-dusted Christmas tree adorned with pink satin bows, blank wish tags, and warm twinkling fairy lights.
- **`day-21.webp` — Un pequeño universo:** Hello Kitty floating dreamily on a tiny puffy blush cloud inside a gentle romantic storybook cosmos of soft pastel-pink and rosy-plum tones, surrounded by miniature ringed pastel planets, twinkling cream stars, and delicate dotted heart constellations.
- **`day-22.webp` — Ya casi es Navidad:** Hello Kitty kneeling warmly on a fluffy pink rug near a cozy storybook fireplace decorated with pink stockings, pine garland, and fairy lights, carefully tying a holiday-red satin ribbon onto neatly stacked wrapped Christmas presents.
- **`day-23.webp` — Una última espera:** Hello Kitty gazing softly out a snowy frost-rimmed window at falling December snow in quiet anticipation, sitting right beside one prominently placed special wrapped blush-and-cherry gift box still neatly closed with a big satin bow and tiny sparkles.
- **`day-24.webp` — El regalo final (CLÍMAX DESTACADO):** Breathtaking, deeply heartwarming storybook centerpiece composition of Hello Kitty dressed in her loveliest festive cherry-red velvet holiday dress with white fluffy trim and iconic red bow, standing in a radiant fairy-lit winter wonderland parlor beside an extraordinary grand pink-and-red wrapped gift box, lush bouquets of soft pink roses, floating strawberry hearts, glowing Christmas tree garlands, gentle snowfall outside an arched window, and a special cream love letter sealed with a red heart wax seal presented right in front — overflowing with tenderness, magic, and handmade warmth (strictly NO text).

---

## C. 1 Ilustración cuadrada para el rompecabezas (`assets/interactions/puzzle/puzzle-art-hk-winter.webp`)

- **`assets/interactions/puzzle/puzzle-art-hk-winter.webp`** (`1:1`, `1024×1024` WebP)
  - *Prompt:* Full-bleed 1:1 square kawaii winter storybook scene specifically balanced for a 3×3 or 4×4 jigsaw puzzle (distinctive charming details in every quadrant): Hello Kitty in the center wearing a cozy red-and-pink knitted sweater and iconic red bow, building a cute tiny snow-kitty snowman beside a pastel-pink decorated Christmas tree on the left, a stack of colorful pink-and-red wrapped gifts on the right, warm glowing string lights arching across the rosy twilight sky at top, and soft snowflakes falling all around. NO borders, NO grid lines, NO text.
