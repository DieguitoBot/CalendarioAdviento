# Personalizar los 24 días desde tu cuenta

La edición se hace en **tu repositorio de GitHub**, iniciando sesión como propietario. La página que recibe Maci solo permite disfrutar el calendario: no tiene panel de administración, subida de archivos, contraseñas de edición ni claves de GitHub en el navegador. El visitante no puede guardar cambios en tus archivos. Mantén tu cuenta protegida y no concedas permisos de escritura a otras cuentas si quieres ser la única persona que los modifica.

Esto distingue dos accesos: **editar** requiere tu cuenta autorizada en GitHub; **ver** el sitio de GitHub Pages es público. Un control de edición privado no convierte las fotos de una web pública en privadas.

## El archivo que vas a editar

Todo el contenido personal se declara en [`src/content/personal.json`](./src/content/personal.json). Hay una entrada para cada día, del `"1"` al `"24"`.

```json
{
  "title": null,
  "showOriginalExperience": true,
  "messages": [],
  "media": [],
  "songs": [],
  "letter": null
}
```

- `title`: un título nuevo entre comillas, o `null` para conservar el original.
- `showOriginalExperience`: `true` conserva la interacción preparada y añade tus detalles; `false` la sustituye por el contenido personal configurado. De este modo también puedes retirar por completo un mensaje o una canción original sin editar componentes.
- `messages`: tantos mensajes como quieras, entre comillas y separados por comas. `[]` elimina los mensajes personales de ese día.
- `media`: lista de fotos, videos y audios, mezclados o de un mismo tipo.
- `songs`: enlaces oficiales, sin alojar canciones comerciales.
- `letter`: carta escrita dentro del JSON o cargada desde un archivo. `null` mantiene la carta original en los días 1, 6 y 24 y no añade una carta en los demás.
- `galleryTitle`: título opcional de la galería de fotografías.

Con `showOriginalExperience: true`, las canciones configuradas sustituyen la sugerencia original de los días 3, 10 y 24; las fotos del día 14 sustituyen su álbum ilustrado. Para sustituir cualquier otra experiencia completa, utiliza `false` y declara los detalles que sí quieres mostrar.

No cambies `schemaVersion: 1` ni elimines las entradas de los días. Los mensajes son texto: no se ejecuta HTML, JavaScript ni Markdown activo. En las cartas, separa los párrafos con una línea en blanco o con `\n\n` en JSON.

## Dónde colocar cada archivo

```text
assets/personal/
├── photos/     .webp, .jpg, .jpeg, .png, .avif
├── videos/     .mp4, .webm y subtítulos .vtt
├── audio/      .mp3, .m4a, .ogg, .wav
└── letters/    .txt, .md (se muestran como texto)
```

En `src`, escribe la ruta **sin** `assets/`, por ejemplo `personal/photos/navidad-01.webp`. Usa nombres sin espacios ni acentos: letras, números, guiones y guiones bajos. Las rutas distinguen mayúsculas y minúsculas. Se admiten subcarpetas. No se admiten URLs externas como archivos multimedia ni rutas con `..`.

El día 24 contiene seis fotografías autorizadas por el propietario. Su álbum muestra cada foto completa en un marco horizontal, con dedicatoria, miniaturas, flechas, controles de teclado (←, →, Inicio y Fin) y deslizamiento táctil. No avanza automáticamente. La revelación y las transiciones respetan el movimiento reducido y el control de animaciones del calendario. Si retiras todas las fotos, vuelve a mostrar una Polaroid ilustrada identificada como tal.

Para corregir una foto que viene de lado en el álbum, añade `"rotation": 90`, `180` o `270` al recurso. El giro es visual y en sentido horario; el archivo original se conserva sin cambios.

## Ejemplo: dos fotos en el día 24

Copia dos fotografías autorizadas en `assets/personal/photos/` y sustituye `media: []` de `"24"` por:

```json
"media": [
  {
    "id": "foto-navidad-01",
    "type": "photo",
    "src": "personal/photos/navidad-01.webp",
    "title": "Un momento para guardar",
    "alt": "Descripción real de lo que aparece en la fotografía",
    "caption": "El texto que quieres escribir bajo esta foto",
    "approvedForPublication": true
  },
  {
    "id": "foto-navidad-02",
    "type": "photo",
    "src": "personal/photos/navidad-02.webp",
    "title": "Otro pequeño recuerdo",
    "alt": "Descripción de la segunda fotografía",
    "caption": "Una segunda nota para Maci",
    "approvedForPublication": true
  }
]
```

Cada `id` debe ser único dentro de ese día. `alt` describe la imagen para lectores de pantalla; `caption` es el texto visible de la Polaroid. La disposición se adapta al número de fotos y al teléfono. No hace falta modificar HTML, CSS ni los componentes.

`approvedForPublication: true` es una declaración tuya de que ese archivo concreto puede publicarse; no obtiene consentimiento de las personas retratadas ni transforma el archivo en privado. Revisa el permiso antes de escribirlo. Si no está autorizado, no lo copies al repositorio ni lo añadas a `media`.

## Ejemplo: video y nota de voz

Añade estos objetos dentro de `media` del día elegido:

```json
{
  "id": "video-saludo",
  "type": "video",
  "src": "personal/videos/saludo.mp4",
  "title": "Un saludo para ti",
  "poster": "personal/photos/portada-video.webp",
  "captions": "personal/videos/saludo.vtt",
  "transcript": "Transcripción de las palabras del video.",
  "caption": "Una pequeña dedicatoria.",
  "approvedForPublication": true
}
```

```json
{
  "id": "nota-de-voz",
  "type": "audio",
  "src": "personal/audio/dedicatoria.mp3",
  "title": "Unas palabras para Maci",
  "transcript": "Lo que se escucha en la grabación.",
  "approvedForPublication": true
}
```

`poster`, `captions`, `transcript` y `caption` son opcionales; omite los campos cuyos archivos todavía no tengas. La autorización del video comprende también su portada y sus subtítulos. Proporciona subtítulos o una transcripción cuando haya palabras relevantes.

Los reproductores tienen controles nativos, no usan autoplay y solicitan `preload="none"`. Iniciar un audio o video pausa el anterior. Ocultar la pestaña o cerrar la experiencia pausa su reproducción. La cajita musical participa en la misma coordinación.

Utiliza grabaciones propias o material con permisos adecuados. MP4 con H.264/AAC y audio MP3 suelen ser opciones interoperables; comprueba el archivo concreto en el teléfono de destino. Reduce duración, dimensiones y tamaño antes de subirlo. No dependas de que un archivo enorme cargue con datos móviles.

## Ejemplo: canción comercial mediante enlace oficial

En `songs`:

```json
"songs": [
  {
    "id": "cancion-para-ti",
    "title": "Nombre de la canción",
    "artist": "Nombre del artista",
    "url": "https://open.spotify.com/track/ID_REAL_DE_LA_CANCION",
    "dedication": "Una explicación breve y personal de por qué la elegiste."
  }
]
```

Se admiten varios enlaces HTTPS oficiales. No hay descarga de canciones, embeds ocultos ni reproducción simulada: Maci abre el proveedor cuando quiere escuchar. Para alojar una canción como audio necesitas autorización para distribuir ese archivo; tener una suscripción de streaming no la proporciona.

## Ejemplo: carta final desde un archivo

Crea `assets/personal/letters/navidad.txt` con el texto final. En el día `"24"`:

```json
"letter": {
  "src": "personal/letters/navidad.txt",
  "approvedForPublication": true
}
```

La carta sustituye la original tanto en el final como en la tarjeta que se descarga. También funciona en los días 1 y 6; en los demás aparece como una carta adicional. Para escribirla directamente en la configuración:

```json
"letter": {
  "text": "Maci, aquí puedes escribir tu carta.\n\nEste es el segundo párrafo.",
  "approvedForPublication": true
}
```

Elige **un** origen: `text` o `src`, no ambos. Para conservar el texto original de `src/content/letters.ts`, vuelve a usar `null`. Para eliminar una carta o dedicatoria original completa, establece `showOriginalExperience: false` y configura únicamente lo que quieras mostrar.

## Reemplazar y eliminar recursos

- **Añadir:** agrega un objeto a `media` o `songs`, o un texto a `messages`.
- **Reemplazar:** cambia la ruta o el enlace del objeto correspondiente. Puedes conservar su `id`; es recomendable un nombre nuevo de archivo, como `navidad-01-v2.webp`, para distinguir versiones.
- **Eliminar de la pantalla:** retira el objeto de la lista.
- **Eliminar del siguiente despliegue:** retira también el archivo que ya no se use. La validación impide compilar si encuentra archivos personales sin referencia autorizada.
- **Eliminar todo el contenido original de un día:** `showOriginalExperience: false`; no hace falta borrar ni modificar su componente.

Eliminar un archivo de una revisión no elimina sus copias anteriores del historial de Git, de artefactos de Actions, de cachés o de dispositivos que lo hayan descargado. No subas primero algo privado con la intención de ocultarlo después.

## Actualizar desde GitHub, incluso durante diciembre

1. Inicia sesión con tu cuenta y abre el repositorio.
2. Trabaja en una rama de contenido para reunir los archivos y su configuración antes de llevarlos a `main`. El editor web de GitHub (`.` desde el repositorio) permite editar varios archivos; la opción **Add file → Upload files** permite subir los recursos autorizados.
3. Sube los archivos a su carpeta y edita `advent-maci/src/content/personal.json`.
4. Comprueba que cada ruta sea exacta, cada foto tenga `alt` y cada recurso esté autorizado. No hay fotos personales de ejemplo que debas publicar para activar la función.
5. Lleva el cambio completo a `main`. El workflow ejecuta validación, auditoría, pruebas, build y navegación móvil/escritorio; después actualiza Pages.
6. Espera a que **Comprobar y compilar** y **Publicar en GitHub Pages** aparezcan en verde. Si falla, revisa el paso correspondiente; la nueva versión no se publica y el despliegue anterior sigue activo.
7. Recarga la página del calendario. No borres los datos del sitio. Las URL de recursos compilados incluyen hashes; los archivos nuevos se incorporan al volver a construir, no al copiar algo a tu disco sin desplegarlo.

Desde tu equipo:

```bash
cd CalendarioAdviento/advent-maci
npm install
npm run validate:personal
npm test
npm run build
npm run test:e2e
```

Las carpetas personales están ignoradas por Git para reducir subidas accidentales. Una vez revisada la autorización, añade **cada archivo concreto** deliberadamente desde la raíz del repositorio:

```bash
git add -f advent-maci/assets/personal/photos/navidad-01.webp
git add advent-maci/src/content/personal.json
git commit -m "Personalizar la galería de Navidad"
git push origin main
```

En el editor web, subir un archivo ya es una acción de publicación al repositorio; `.gitignore` no impide una subida manual deliberada. No introduzcas archivos privados como borradores en esas carpetas: aunque la compilación los rechace, un commit público puede haberlos expuesto ya.

## Por qué no se pierde el progreso

Los datos personales de contenido no se guardan encima del progreso. El calendario sigue usando las claves existentes `maci-2026:opened`, `maci-2026:tree`, `maci-2026:wish`, etc. Modificar fotos, mensajes, canciones, cartas o `schemaVersion` no ejecuta un borrado ni cambia esos identificadores.

Para conservarlo, mantén el año del calendario, los números de día, el mismo dominio y la misma ruta de publicación. Cambiar de navegador/dispositivo/dominio, el modo privado o borrar datos del sitio puede separar o eliminar ese almacenamiento. Una recarga normal o un nuevo despliegue sobre la misma dirección no lo borra. Los regalos ya abiertos muestran su contenido actualizado cuando se vuelven a abrir.

## Privacidad real y alternativa de acceso privado

**En un sitio estático público, los archivos pueden ser accesibles antes de su fecha de desbloqueo.** El calendario comprueba la fecha en el cliente para cuidar la sorpresa; no proporciona autorización de lectura. Fotos, videos, audios, cartas y mensajes incorporados al build pueden inspeccionarse o descargarse. En este repositorio público, los archivos fuente y su historial también son públicos. Los nombres difíciles de adivinar y las URL con hashes no son una barrera de privacidad.

Si necesitas confidencialidad:

1. No subas ese material al repositorio público ni al sitio de Pages actual.
2. Guarda el código y los recursos en un repositorio privado y aloja el sitio detrás de un control de acceso real, por ejemplo una aplicación protegida por **Cloudflare Access**, con una política que permita únicamente las identidades elegidas. Esa capa se configura en el servidor/proveedor; no se implementa como una contraseña dentro de React.
3. Protege también las rutas de imágenes/videos/audio, las URL alternativas del origen y los entornos de preview. No mantengas una copia pública de los mismos archivos en GitHub Pages que permita evitar el control.
4. Mantén la edición en tu cuenta de GitHub; el permiso de visualización de Maci puede ser independiente. Restringir visitantes no les da permiso de editar.

Una protección de acceso al sitio evita lectores no autorizados, pero un visitante que sí tiene acceso aún puede inspeccionar los recursos futuros incluidos en su descarga. Si además necesitas una fecha de disponibilidad que no se pueda adelantar técnicamente, haría falta servir cada archivo desde un origen autorizado que compruebe también la fecha. Esa alternativa requiere infraestructura adicional y no forma parte de este calendario estático.

Referencias oficiales: [GitHub Pages como alojamiento estático](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages), [Cloudflare Access para aplicaciones web](https://developers.cloudflare.com/cloudflare-one/access-controls/applications/http-apps/). No se ha creado ni contratado esa alternativa privada ni se ha modificado la visibilidad del repositorio.
