# 365 días contigo — web de aniversario

Una página romántica y adaptable a celulares para el primer aniversario de Daniel y Michi.

## Archivos
- `index.html`: estructura y contenido de la página.
- `styles.css`: colores, tipografías, diseño adaptable y animaciones.
- `script.js`: música, sobres interactivos, carta desplegable y corazones.
- `assets/`: aquí van tus fotos, videos, capturas y canción.

## Cómo personalizar las fotos
Copia tus archivos a `assets/` y usa estos nombres (o cambia las rutas en `index.html`):

- `foto-comienzo.jpg`
- `recuerdo-1.jpg`, `recuerdo-2.jpg`, `recuerdo-3.jpg`
- `foto-1.jpg`, `foto-2.jpg`, `foto-3.jpg`, `foto-4.jpg`
- `chat-1.jpg`, `chat-2.jpg`

Puedes usar `.png`, pero si cambias la extensión, actualiza también el nombre en `index.html`.

## Cómo agregar videos
Coloca dos videos MP4 en `assets/`:
- `video-1.mp4`
- `video-2.mp4`

Opcionalmente añade imágenes de portada:
- `video-poster-1.jpg`
- `video-poster-2.jpg`

## Cómo agregar música
Coloca una canción MP3 que tengas derecho a usar en `assets/cancion.mp3`.
La reproducción comienza cuando la visitante toca el botón de música. Los navegadores móviles suelen bloquear el autoplay.

## Cómo cambiar mensajes
Abre `index.html` para editar la carta y los textos de la línea del tiempo.
Los mensajes de los sobres están en `data-message` en cada botón.

## Probar en tu PC
Abre `index.html` en el navegador. Para probar videos y audio de forma más fiable, usa un servidor local:
1. Abre una terminal en esta carpeta.
2. Ejecuta `python -m http.server 8000`
3. Visita `http://localhost:8000`

## Publicarla para que Michi la abra desde su celular
Una opción sencilla es GitHub Pages:
1. Crea un repositorio nuevo en GitHub.
2. Sube el contenido de esta carpeta (incluida la carpeta `assets`).
3. En Settings → Pages, activa la publicación desde la rama `main` y la carpeta `/root`.
4. Espera a que GitHub genere el enlace público.

**Privacidad:** GitHub Pages publica la página para cualquiera que tenga o encuentre el enlace. No subas capturas, fotos, videos ni información que alguno de los dos considere privada. Si quieres restringir el acceso, podemos preparar una versión con contraseña y alojamiento compatible.

## Nota
La web es una plantilla inicial: los espacios de medios son marcadores para que añadas tus recuerdos reales. No contiene fotos, videos ni música de ustedes todavía.
