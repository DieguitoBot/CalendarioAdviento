# Music Curation — «24 Days with Maci»

Curaduría musical íntima, cálida, romántica y acogedora pensada para acompañar sin invadir la experiencia de **«Un diciembre especial para ti»**.

> **Política de derechos de autor:** No se descargan, alojan ni redistribuyen archivos de audio protegidos. Todos los temas se integran exclusivamente mediante enlaces oficiales verificados o reproductores embebidos oficiales (Spotify Embed / apertura externa), complementados opcionalmente con un sutil sonido ambiental tipo cajita de música generado localmente con Web Audio API (sin copyright).

---

## 1. Playlist oficial curada (16 pistas)

| # | Canción | Artista | Categoría | Ambiente emocional | Días sugeridos | Enlace oficial Spotify |
|---:|---|---|---|---|---|---|
| 01 | **Love To Keep Me Warm** | Laufey & dodie | Navideña acústica / Jazz suave | Calidez invernal, chimenea, ternura juguetona y abrazo navideño | Día 01, Día 04, Día 22 | https://open.spotify.com/track/1RhrPW9KMZlxqGxO9jIHzM |
| 02 | **From The Start** | Laufey | Bossa-jazz romántico | Coquetería dulce, sonrisas discretas y emoción de diciembre | Día 02, Día 12 | https://open.spotify.com/track/43iIQbw5hx986dUEZbr3eN |
| 03 | **seasons** | wave to earth | Indie lo-fi cálido | Nostalgia suave, calma otoñal-invernal y cariño honesto | Día 03, Día 15 | https://open.spotify.com/track/3pKkcogcwtktLaeZxWwJQC |
| 04 | **love.** | wave to earth | Dreamy indie romántico | Intimidad serena, como leer una carta bajo una manta | Día 06, Día 17 | https://open.spotify.com/track/3r8RTEY5WZIAiyO18H1xHN |
| 05 | **Glue Song** | beabadoobee | Indie acústico dulce | Ternura inocente, alegría cotidiana y sensación kawaii-artesanal | Día 05, Día 13 | https://open.spotify.com/track/3iBgrkexCzVuPy4O9vx7Mf |
| 06 | **Bags** | Clairo | Bedroom indie suave | Calidez nostálgica, cercanía sincera y tardes lentas | Día 10, Día 14 | https://open.spotify.com/track/6UFivO2zkkPKPoG0rIBZ6s |
| 07 | **Only in My Dreams** | The Marías | Dream-pop aterciopelado | Ensoñación rosada, luces suaves y cielo nocturno | Día 07, Día 21 | https://open.spotify.com/track/0Njh8yOqamWw0Uldp73p8u |
| 08 | **No One Noticed** | The Marías | Dream-pop íntimo | Quietud nocturna junto a la ventana iluminada por la luna | Día 18 | https://open.spotify.com/track/3039C2vB1o74m9U6lY1Jm6 |
| 09 | **Nothing** | Bruno Major | Soul acústico íntimo | Complicidad cotidiana, descansar juntos sin prisa | Día 08, Día 11 | https://open.spotify.com/track/1lORkxEMmsCZqhoxcmk3A3 |
| 10 | **Easily** | Bruno Major | R&B / Balada cálida | Serenidad emocional, sinceridad suave y elegancia | Día 19 | https://open.spotify.com/track/2f6yNaLnjPZ064B0v5r3yR |
| 11 | **Best Part (feat. H.E.R.)** | Daniel Caesar | R&B acústico romántico | Gratitud profunda, dulzura sincera — ideal para el gran cierre | Día 24 | https://open.spotify.com/track/1RMJOxR6GRPsBHL8qeC2ux |
| 12 | **Christmas Time Is Here** | Vince Guaraldi Trio | Piano jazz navideño | Clásico invernal delicado, nieve cayendo suavemente por la ventana | Hero / Día 16, Día 20 | https://open.spotify.com/track/3CWq0pAKKTWb0K4yiglDc4 |
| 13 | **Have Yourself a Merry Little Christmas** | Phoebe Bridgers | Acústica navideña íntima | Víspera tranquila, luz cálida y expectativa dulce | Día 23 | https://open.spotify.com/track/40w4pJ9xs976yVdfS9q7vL |
| 14 | **Peace** | Norah Jones | Piano y voz cálida | Sosiego absoluto, pausa bonita y respiración lenta | Día 08, Día 18 | https://open.spotify.com/track/17wcvuT5xmajd0efDL2bRD |
| 15 | **River Flows in You** | Yiruma | Piano instrumental | Delicadeza cristalina para leer cartas y pedir deseos bajo estrellas | Día 09, Día 17 | https://open.spotify.com/track/2uGNaqG1R6p0C5i2N54N3n |
| 16 | **Merry Christmas Mr. Lawrence** | Ryuichi Sakamoto | Piano instrumental invernal | Emoción cinematográfica sutil, mágica y profundamente memorable | Día 23, Día 24 | https://open.spotify.com/track/5cQ3N9j7nUeZ7E0W33496S |

---

## 2. Recomendaciones de integración UX para Codex

1. **Nunca reproducir audio automáticamente con volumen alto:** Mantener la experiencia silenciosa al entrar, con un pequeño widget discreto del reproductor retro (`assets/interactions/music-player/`) donde Maci pueda activar la música cuando lo desee.
2. **Integración limpia sin violar derechos:** Usar `https://open.spotify.com/embed/track/{spotifyTrackId}?utm_source=generator&theme=0` dentro del reproductor de los días musicales (Día 03 y Día 10) y ofrecer enlace directo «Escuchar en Spotify» desde `assets/music/playlist.json`.
3. **Micro-sonidos opcionales 100% libres de derechos:** Si se desea un toque sonoro al abrir una caja o girar el gachapon, sintetizar campanas suaves (frecuencias pentatónicas de celesta/cajita de música con `AudioContext` en ganancia baja `0.06`, respetando el botón `icons/volume-off.svg`).
4. **Verificación previa al despliegue:** Comprobar disponibilidad regional de cada embed de Spotify en el país de Maci antes de publicar el 1 de diciembre de 2026.
