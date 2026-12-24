# Recursos personales del propietario

Carpetas disponibles: `photos/`, `videos/`, `audio/` y `letters/`. La carpeta `photos/` incluye las seis fotografías del álbum del día 24, publicadas por indicación del propietario. Las demás carpetas están disponibles para nuevos detalles.

Declara cada recurso en `src/content/personal.json`. Solo añade archivos autorizados para su publicación; `approvedForPublication: true` es una declaración del propietario. La compilación rechaza archivos faltantes, recursos no autorizados y archivos personales sin referencia.

Los archivos de estas cuatro carpetas están ignorados por Git de forma predeterminada. Añádelos individualmente después de revisar permisos. Una subida manual a GitHub puede ser pública inmediatamente, aunque todavía no exista un despliegue.

La guía completa está en [`PERSONALIZATION.md`](../../PERSONALIZATION.md). La web no incluye un editor público: las modificaciones se hacen desde la cuenta del propietario en GitHub.
