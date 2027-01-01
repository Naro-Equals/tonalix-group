# Seguridad — Tonalix-Group-WEB

## Sello Neralu — verificación de origen

- **Canal oficial único:** `github.com/Naro-Equals/tonalix-group` (y, si aplica, su
  sitio oficial enlazado desde ese repositorio). Cualquier copia en otro
  dominio/cuenta, o un zip/APK/instalador que pida desactivar protecciones,
  ejecutar scripts de origen desconocido o introducir credenciales, **no es
  oficial**: no lo ejecutes.
- **Huella de autoría:** `75f89e8650491ce2` (comentario «Sello Neralu» en el README).
  Si una copia conserva esta huella pero no está en el canal oficial, es un clon.
- **Descargas:** verifica siempre el SHA-256 publicado junto al artefacto en
  la Release oficial antes de usarlo: `sha256sum -c <archivo>.sha256`
  (Linux) o `Get-FileHash <archivo> -Algorithm SHA256` (PowerShell), y
  compara con el valor publicado. Si no coincide, descarta el archivo.
- **Anti-phishing:** este proyecto nunca pide contraseñas, tokens ni pagos
  fuera del canal oficial, ni por correo o mensajes de terceros.

## Reportar una vulnerabilidad

No abras un issue público con detalles explotables. Contacta en privado con
el mantenedor a través de su perfil oficial de GitHub describiendo el impacto
y cómo reproducirlo.
