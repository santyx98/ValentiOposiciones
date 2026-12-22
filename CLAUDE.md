# Valenti Oposiciones

Web de venta del material de Claudia Fernández García para las oposiciones de Filosofía de Educación Secundaria, en valentioposiciones.com. Vende el temario teórico, la programación didáctica y un pack con los dos. La web no cobra: el cliente rellena el formulario, se le responde por correo y la venta se cierra por WhatsApp. "Valenti" a secas es esta web. "Claudia Valenti" o "Caerellia" es el blog, otra web.

## Dónde vive

- Repositorio santyx98/ValentiOposiciones, público (transferido desde santiagojprofe el 13/12/2026: los enlaces antiguos redirigen). GitHub Pages publica `main` con `.github/workflows/static.yml`, que quita antes los archivos de trabajo (`CLAUDE.md`, `docs`, `.claude`, `herramientas`). Se sube a `main` directamente, como dicen las normas comunes.
- Toda la web está en `index.html` (con el JavaScript en línea) y `styles.css`, con las imágenes en `assets/img`. GitHub Pages distingue mayúsculas en los nombres de archivo e ignora `_headers`.
- `.gitignore` es una lista blanca: un archivo nuevo que deba subirse hay que añadirlo a la lista.
- En la carpeta del ordenador hay material privado que no está en GitHub ni en las sesiones en la nube: los PDF del temario (`archivosPDF`), las carpetas de clientes, el listado de ventas y `MarcaDeAgua.exe`. Nunca van al repositorio.

Secciones, en este orden: cabecera, portada (perfil, 40 temas y 96,76 %), Sobre mí, Método (“¿Por qué no los 71 temas?” con la gráfica), Temario (lista desplegable por bloques), Precios (tres tarjetas), Contacto (formulario), Motivación (capturas de mensajes) y pie con redes y aviso legal en una ventana.

## Oferta

Los valores están en `herramientas/datos.mjs` (constante `OFERTA`) y la comprobación avisa si `index.html` no cuadra con ellos. Si cambia la oferta, cambia los dos, recalcula y enseña la cuenta, y actualiza las respuestas de correo.

- Temario: 40 de los 71 temas oficiales, en 5 bloques (Lógica y Lenguaje, Metafísica, Antropología y Psicología, Política y Ética, Historia de la Filosofía). El examen saca 4 al azar: probabilidad de que salga al menos uno, 1 - C(31,4)/C(71,4) = 96,76 %.
- Temario: 9 € por tema suelto, 8 € en bloque, 7 € comprando todos. Tachado 360 € (40 x 9), final 280 € (40 x 7).
- Programación didáctica: 90 €, más 12 unidades a 5 € o a 3 € comprando todas. Tachado 150 €, final 126 €.
- Pack completo sin precio publicado. El vídeo explicativo se descartó. Descuento de hasta 30 € (10 %) por etiquetar a la web en redes.

## Formulario y correos

El formulario envía a Web3Forms nombre, correo, producto (“Temario”, “programación”, “Pack completo” u “Otro”) y comentario opcional. Contacto público valenti.opos@gmail.com, WhatsApp de venta 684 64 45 45. Hay una respuesta por producto con la misma estructura: “¡Buenas!”, confirmación de la solicitud, qué incluye, precio (salvo el pack), mención al pack si pidió una parte, invitación a WhatsApp y “¡Muchas gracias!”.

## Venta y entrega (solo en el ordenador)

`MarcaDeAgua.exe` pide los datos del comprador y los temas y crea en `archivosPDF` una carpeta con sus temas con marca de agua, páginas convertidas en imagen y comprimidos. Se envían en un archivo comprimido con contraseña. El ejecutable, “compilar codigo.ps1” y el código (`assets/marcaAgua.py`) están en `valenti/marca-de-agua` del repositorio privado santyx98/webs-privado, nunca en este. Llegan allí solos desde la carpeta de OneDrive con su script de sincronización. Si se modifica el código, se recompila con “compilar codigo.ps1” en esa carpeta de OneDrive. Los datos de clientes se usan solo para la tarea y no se repiten.

## Diseño heredado

La web es anterior a las normas comunes. No la cambies para cumplirlas sin que te lo pida. Lo que choca está en las notas, en Pendientes. La documentación de las oposiciones de Maestros está en `valenti/magisterio` de santyx98/webs-privado.

## Notas

Las notas (estado, decisiones y pendientes) están en `notas/valenti.md` del repositorio privado santyx98/webs-privado, porque este es público. Donde las normas comunes dicen `docs/notas.md`, vale ese archivo. En el ordenador está en `C:\dev\webs-privado` (haz `git pull` antes de leerlo). En la nube, añade o clona ese repositorio. Léelas si la tarea depende de algo decidido o pendiente. Se cambian allí con ediciones puntuales y se suben a su `main` después de subir el cambio de la web. Si no tienes acceso, dilo y no crees otras notas aquí.

@docs/normas-comunes.md
