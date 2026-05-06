# Portal API Colombia

## Descripción

**Portal API Colombia** es un mini portal web informativo que consume datos en tiempo real desde la API pública **https://api-colombia.com/**.

El objetivo principal del proyecto es demostrar el consumo de una API REST utilizando `fetch`, el manejo asíncrono de datos con promesas y la manipulación dinámica del DOM con JavaScript vanilla.

### Páginas desarrolladas:

- **`index.html`** – Página de inicio con menú de navegación.
- **`colombia.html`** – Información general del país (bandera, población, capital, idiomas, moneda, etc.).
- **`presidentes.html`** – Listado cronológico de los presidentes de Colombia con foto, fechas de mandato y partido político.
- **`departamentos.html`** – Listado completo de los departamentos de Colombia con nombre, región, descripción, superficie y población.

---

## Tecnologías utilizadas

- **HTML5** – Estructura semántica  
- **CSS3** – Diseño moderno, variables CSS, diseño responsivo y efectos hover  
- **JavaScript Vanilla** – Consumo de API con `fetch`, manipulación del DOM y ordenamiento de datos  
- **Git** y **GitHub** – Control de versiones  

---

## Instrucciones de uso

1. Clona el repositorio:

```bash
git clone https://github.com/jhonrue28/portalApiColombia.git
```

2. Abre la carpeta del proyecto en tu explorador de archivos.  
3. Abre el archivo `index.html` en tu navegador (se recomienda Chrome o Edge).  
4. Navega entre las diferentes secciones utilizando los botones del menú.  

**Nota:** No requiere instalación de dependencias ni servidor local. Funciona directamente abriendo los archivos HTML.

---

## Dificultades en el desarrollo

Durante el desarrollo del proyecto enfrenté varios retos, siendo el principal:

### Mayor dificultad:

Implementar correctamente el ciclo para mostrar múltiples elementos (departamentos y presidentes).

Inicialmente tuve problemas para recorrer los arrays que devuelve la API y repetir el bloque de HTML para cada elemento usando `forEach()`. Me costó entender cómo crear dinámicamente los contenedores `div` y agregar el contenido HTML de forma correcta dentro de cada iteración.

### Otras dificultades encontradas:

- Manejo correcto de promesas y errores con `.catch()`  
- Ordenar los presidentes cronológicamente por fecha de inicio de mandato  
- Ajustes de diseño responsivo para que se viera bien en móviles  
- Corregir rutas de archivos JavaScript y CSS entre las diferentes páginas  

---

## Autor

**Jhonatan David Rueda Galeano**

Proyecto desarrollado como parte del proceso de formación en Desarrollo Web.
