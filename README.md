# 24 Days with Maci

Calendario de Adviento personal para Maci, del 1 al 24 de diciembre de 2026. Diseñado para PC y teléfono, con 24 pequeñas experiencias y los recursos originales de Antigravity.

El proyecto se encuentra en [`advent-maci/`](./advent-maci). Allí están el [código](./advent-maci/src), la [guía de instalación y personalización](./advent-maci/README.md) y el [informe de validación](./advent-maci/VALIDATION.md).

## Publicación con GitHub Actions

El workflow [`pages.yml`](./.github/workflows/pages.yml) instala las dependencias, audita las ilustraciones, ejecuta Vitest, compila y prueba la versión de producción con Playwright a cuatro tamaños de pantalla. Solo publica si esas comprobaciones terminan correctamente.

En **Settings → Pages → Build and deployment → Source**, seleccionar **GitHub Actions** una sola vez. Después, cada push a `main` actualiza el sitio. También puede ejecutarse manualmente desde **Actions → Calendario · pruebas y GitHub Pages → Run workflow**.

Dirección prevista, una vez que GitHub confirme el despliegue: **https://dieguitobot.github.io/CalendarioAdviento/**. El sitio sirve la misma experiencia responsive en computadora y teléfono; no requiere instalar una aplicación.

Las capturas reales y los informes se conservan en el artefacto **validacion-calendario** de cada ejecución. El `package-lock.json` está versionado para que el despliegue utilice las mismas dependencias verificadas. La dirección prevista no constituye una confirmación de que el despliegue ya esté activo.

La [guía de personalización multimedia](./advent-maci/PERSONALIZATION.md) permite administrar fotos, videos, audios, canciones y mensajes de los 24 días desde la cuenta del propietario. El día 24 incluye un álbum con seis fotografías autorizadas por el propietario. No hay un editor público.
