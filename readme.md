# PA4 — Museo de Arte de Lima (MALI)

## Integrantes del grupo
- Kevin Sanchez Melgarejo
- Alejandra Venturi Iglesias
- Valentin Formigo Montiel

Completen en el documento original de PA4 el número de grupo, los correos electrónicos y el porcentaje de participación de cada integrante. La guía solicita ordenar los nombres alfabéticamente por apellido paterno; revisen el orden según el apellido registrado oficialmente.


Sitio web académico de cuatro páginas: Inicio, Colección, Planifica tu visita y Ubicación. Incluye mapa interactivo, diseño adaptable, plugin jQuery bxSlider y una página con Bootstrap 5.3.

## Estructura
- `index.html`: portada e introducción
- `coleccion.html`: página maquetada con Bootstrap 5.3, tarjetas, tabla, botones y modal
- `visita.html`: información para planificar la visita y plugin bxSlider
- `contacto.html`: dirección y mapa interactivo
- `css/estilos.css`: estilos del sitio
- `js/main.js`: menú responsive, bxSlider y contenido del modal

## Probar localmente
Abre `index.html` en un navegador con conexión a internet. Los mapas, fuentes, imágenes y bibliotecas se cargan desde servicios externos/CDN.

## Publicar en GitHub y Netlify
1. Crea un repositorio público en GitHub y sube estos archivos a la raíz.
2. Crea al menos dos ramas además de `main`, trabaja en ellas, y registra commits claros.
3. Integra las ramas en `main` y sube los cambios.
4. En Netlify elige **Add new site → Import an existing project → GitHub**, selecciona el repositorio y la rama `main`. Para este sitio estático deja vacío el comando de build y usa `.` como directorio de publicación (o `/` si la interfaz lo indica).
5. Verifica las cuatro páginas y los enlaces en la URL publicada.

### Ejemplo de flujo Git
```bash
git init
git add .
git commit -m "crear estructura inicial del sitio MALI"
git branch coleccion
git branch ubicacion
git remote add origin https://github.com/TU-USUARIO/TU-REPOSITORIO.git
git push -u origin main
git push -u origin coleccion
git push -u origin ubicacion
```
Para cumplir el criterio de trabajo real en ramas, cambia a cada rama, realiza modificaciones propias y commits, luego integra cada rama a `main` mediante `git merge --no-ff nombre-rama` y vuelve a subir `main`. No basta con crear ramas vacías.

## Fuentes consultadas (formato APA 7)
Museo de Arte de Lima. (s. f.). *Visitas*. https://mali.pe/es/visitas/

Museo de Arte de Lima. (s. f.). *Colección y biblioteca*. https://mali.pe/es/colecciones-y-archivo/

Ministerio de Cultura del Perú. (s. f.). *Museo de Arte de Lima-MALI*. https://museos.cultura.pe/index.php/museos/museo-de-arte-de-lima-mali

Nota: los horarios y tarifas pueden cambiar; se recomienda confirmarlos en el sitio oficial antes de la visita. Las imágenes ilustrativas del diseño se cargan desde Unsplash y no representan necesariamente obras pertenecientes al MALI.


## Mapa de ubicación integrado
La página `contacto.html` contiene un mapa de Google Maps incrustado dentro de la propia página, con un enlace adicional para abrir indicaciones. La portada `index.html` también muestra una vista previa del mapa.
