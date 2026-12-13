# S.T CLAM HUAYCHAO

Sitio web estático para la empresa de transporte S.T CLAM HUAYCHAO.

## Contenido

- `index.html`: página de inicio.
- `nosotros.html`: información de la empresa.
- `servicios.html`: servicios de transporte.
- `rutas.html`: ruta Pucara – Huaychao – Huayllay.
- `reservar.html`: formulario para solicitar transporte.
- `contacto.html`: información y acceso a reservas.
- `css/estilos.css`: estilos y diseño adaptable.
- `js/script.js`: menú móvil y envío de solicitudes a WhatsApp.
- `assets/`: logotipo y portada de CLAM.

## Ver el sitio localmente

Abre la carpeta en Visual Studio Code y ejecuta `index.html` con Live Server. También puedes abrir `index.html` directamente en un navegador.

## Publicar en GitHub Pages

1. Crea un repositorio nuevo en GitHub, por ejemplo `st-clam-huaychao`.
2. Sube **todo el contenido de esta carpeta**, conservando las carpetas `assets`, `css` y `js`.
3. En GitHub entra a **Settings → Pages**.
4. En **Build and deployment**, selecciona **Deploy from a branch**.
5. Selecciona la rama `main` y la carpeta `/ (root)`, y guarda.
6. Espera a que GitHub Pages publique el sitio. La dirección aparecerá en esa misma sección.

## Contacto por WhatsApp

El formulario utiliza el número de Perú `+51 929 631 086`, configurado en `js/script.js` como `51929631086`. Al enviar el formulario, el navegador abre WhatsApp con el mensaje preparado. La persona todavía debe pulsar **Enviar** en WhatsApp.

El sitio no almacena reservas en una base de datos.

## Personalización

- Cambia las imágenes dentro de `assets/` manteniendo sus nombres, o actualiza las rutas en `css/estilos.css`.
- Edita los textos directamente en cada archivo HTML.
- La fuente decorativa Lobster se aplica a los títulos. Se descarga desde Google Fonts, por lo que requiere conexión a internet; si no hay conexión, se usará una fuente cursiva alternativa.
