# Catálogo de cursos

Sitio estático hecho con Astro y Tailwind CSS v4, con una paleta clara. Los colores están en `src/styles/global.css`. Los materiales están en Google Drive; aquí solo se publican las fichas y los enlaces.

## Ejecutar y compilar

Requiere Node 22.23.4 o posterior.

```sh
npm install       # solo la primera vez
npm run dev       # desarrollo, en http://localhost:4321
npm run build     # revisa los datos y genera el sitio en dist/
npm run preview   # muestra localmente lo compilado
```

## Publicar

Cada `git push` a `main` actualiza las dos webs:

- **GitHub Pages:** lo hace `.github/workflows/pages.yml`, que calcula la dirección por su cuenta.
- **Cloudflare:** compila con `npm run build` y publica `dist/` según `wrangler.jsonc`. La dirección pública se indica en la variable de compilación `SITIO_URL`.

El repositorio es público: no guardes en él contraseñas, claves, correos de alumnos ni materiales. `.gitignore` excluye los archivos privados más habituales, pero no sustituye revisar qué se sube.

## Agregar un curso

1. Copia `src/content/cursos/_plantilla.md` con otro nombre, por ejemplo `fotografia.md`. El nombre del archivo será la dirección: `/cursos/fotografia/`.
2. Completa los datos de la cabecera y escribe la descripción debajo.
3. Ejecuta `npm run build`. Si falta un dato o el enlace no es de Google Drive, el error indica el archivo y el campo. También avisa si queda un enlace de ejemplo.

El filtro de áreas se genera con el campo `area`: escribe siempre igual cada una.

Los enlaces de consulta van en `apoyo`, cada uno con `titulo`, `url` y `grupo` (por ejemplo, "Sesión 1").

## Cambiar el enlace de Drive

Edita la línea `drive` del archivo del curso:

```yaml
drive: "https://drive.google.com/drive/folders/..."
```

Con `drive: ""` la ficha muestra "Material pendiente". Después de cualquier cambio hay que volver a compilar y publicar.

Quien visite el sitio puede ver el enlace. El acceso se controla en Drive: comparte la carpeta como "Restringido" y agrega los correos de los alumnos.

## Colores y modo oscuro

Los colores están en `src/styles/global.css`, con el valor claro y el oscuro juntos. El sitio usa el modo del dispositivo hasta que el alumno mueve el interruptor; su elección queda guardada en ese navegador.

## Movimiento

Está reunido en `src/components/Movimiento.astro`. Motion hace la entrada de cada página y USAL la de los elementos al bajar. Para animar otro bloque, añádele el atributo `data-aparece`.

## Nombre, textos y contacto

Están en `src/sitio.ts`. Las direcciones canónicas y la imagen que aparece al compartir (`public/og.png`) usan `SITIO_URL`; sin esa variable, se usa `url`. Si completas `contacto`, los cursos sin material muestran un botón para preguntar por correo.
