# Capturas de interfaz

`PRODUCTION_TEST=1 npm run test:e2e` genera capturas reales con Chromium de la entrada, inicio, calendario, carta, ramo, constelación, árbol, música y final.

El álbum del día 24 y la selfie corregida se capturan a 360, 390, 768 y 1440 px en `11-album-navidad-*.png` y `12-selfie-navidad-*.png`. Las capturas de móvil y escritorio se inspeccionaron localmente el 24 de diciembre de 2026.

Los PNG generados están ignorados por Git. GitHub Actions los conserva en el artefacto `validacion-calendario` de cada ejecución.
