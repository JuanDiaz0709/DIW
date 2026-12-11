# Créditos de recursos — Proyecto Zenon (UT3)

Todos los recursos se han descargado mediante una petición con **User-Agent de Google Chrome** (Chrome 126) y se guardan en la carpeta `recursos`. Se documenta autor, licencia y enlace original aunque las licencias no exijan atribución, por buena práctica profesional.

## Fotografías

| Archivo | Autor/a | Licencia | Enlace original | Uso |
|---|---|---|---|---|
| `01-teclado-rgb-rafael-minguet.jpg` (1200 px) | Rafael Minguet Delgado | Pexels License (gratuita, sin atribución obligatoria) | https://www.pexels.com/photo/close-up-of-rgb-mechanical-keyboard-with-neon-lights-37607989 | `estadisticas.html` |
| `02-esports-equipo-yan-krukau.jpg` (1600 px) | Yan Krukau | Pexels License (gratuita, sin atribución obligatoria) | https://www.pexels.com/photo/team-playing-competitive-e-sports-9071736 | Hero de `index.html` |
| `02-esports-equipo-yan-krukau-1200.jpg` (1200 px) | Yan Krukau | Pexels License | — (variante optimizada) | `srcset` del hero |
| `02-esports-equipo-yan-krukau-800.jpg` (800 px) | Yan Krukau | Pexels License | — (variante optimizada) | `srcset` del hero |
| `03-esports-matheus-bertelli.jpg` (1200 px) | Matheus Bertelli | Pexels License (gratuita, sin atribución obligatoria) | https://www.pexels.com/photo/e-sports-teams-competing-in-a-tournament-19012046 | `clips.html` |

Las tres fotografías originales medían 1600 px de ancho y se han redimensionado con **Pillow** (calidad 80, progresivo) para reducir peso. La foto `02` genera además las variantes `800` y `1200` que alimentan el atributo `srcset` del hero.

## Vídeo

| Archivo | Origen | Licencia | Uso |
|---|---|---|---|
| `audiovisual/clip-cs2.webm` | Grabación propia de una partida de Counter-Strike 2 en Nuke | Material propio | `<source>` principal de `index.html` y `clips.html` |
| `audiovisual/clip-cs2.mp4` | Grabación propia de una partida de Counter-Strike 2 en Nuke | Material propio | `<source>` alternativo de `index.html` y `clips.html` |
| `audiovisual/poster-clip.jpg` | Fotograma del clip de CS2 en Nuke | Material propio | Póster del reproductor (1920 px) |

El clip dura 46 s y se ofrece en **WebM (VP9) y MP4 (H.264)** a 1080p para cubrir los dos formatos exigidos. Recoge una ronda en Nuke con control del sitio A mediante humo, incendiaria y flash, recogida de AWP y bajas con AWP y Zeus x27. El `<video>` usa `preload="metadata"` y póster para no descargar todo el archivo al abrir la página.

## Iconos

| Archivo | Autor/a | Licencia | Enlace original |
|---|---|---|---|
| `icono-analytics-material-symbols.svg` | Google (Material Symbols Outlined, icono `analytics`) | Apache License 2.0 | https://fonts.google.com/icons?selected=Material+Symbols+Outlined:analytics |
| `img/logo-zenon.svg`, `img/icono-*.svg`, `img/usuario.png` | Proyecto Zenon (material propio) | Uso propio | — |
| `img/sello-w3c.svg` | Elaboración propia inspirada en el sello W3C | Uso propio | — |

El SVG de Material Symbols se ha teñido con el color primario del proyecto (`#48E5C2`) y se usa junto al logotipo en el header.

## Notas

- Las fotos descargadas de Pexels se sirvieron originalmente en AVIF por el CDN; se han convertido a JPEG real para garantizar compatibilidad.
- Todo el material audiovisual es propio del alumno. El clip de CS2 es una grabación real de una partida y se publica a 1080p en MP4 y WebM.
