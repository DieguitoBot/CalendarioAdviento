# Capturas de interfaz pendientes

No se han generado capturas de navegador. El entorno de ejecución impidió iniciar el servidor (`socket: Operation not permitted`) y Chromium (`crashpad setsockopt: Operation not permitted`, salida SIGTRAP).

`npm run test:e2e` generará capturas reales de entrada, inicio y calendario a 360×800, 390×844, 768×1024 y 1440×900, carta, ramo, constelación, árbol, música y final. Revisar las imágenes y corregir cualquier problema observado antes de compartir el calendario.

Una imagen de contacto de los recursos originales se usó para inspeccionar el arte; no se presenta como captura de la aplicación.

Actualización: GitHub Actions sí pudo iniciar Chromium y generar las capturas durante las pruebas remotas. Se conservan en el artefacto `validacion-calendario` de cada ejecución; esta carpeta local no contiene esas descargas.
