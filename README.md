# Portafolio Profesional — HTML / CSS / JS

Plantilla modular y escalable para tu portafolio de Arquitectura de Datos / Ciencia de Datos.
Todo el contenido vive en **archivos de datos**; el resto del código genera la página
automáticamente a partir de ellos, así que ampliar el sitio nunca implica tocar el HTML.

## Estructura del proyecto

```
/index.html                                    → estructura de la página (no la editas para agregar contenido)
/css/styles.css                                → todos los estilos
/js/data/contenido.js                          → ⭐ PERFIL, CURSOS, HOBBIES y PROYECTOS
/js/data/conocimientos/
    _cargador.js                               → motor: define registrarTema() (no lo tocas)
    manifest.js                                → ⭐ lista de archivos de tema que existen (agregas 1 línea por tema nuevo)
    <bloque-id>/
        <materia-id>/
            <tema-id>.js                       → ⭐ UN archivo por tema — aquí escribes tu contenido
/js/components.js                              → funciones que generan el HTML de cada tarjeta/componente
/js/app.js                                     → inicializa la página
/assets/img/                                   → tus imágenes, diagramas, gráficos, capturas
```

Los archivos marcados con ⭐ son los que vas a editar normalmente. `_cargador.js`,
`components.js` y `app.js` casi nunca los tocas: son "motor", no contenido.

## Cómo ver la página localmente

```bash
cd portfolio
python3 -m http.server 8000
# abre http://localhost:8000
```

---

## "Áreas de conocimiento" — por carpetas, un archivo por tema

Esta es la forma de organizar `CONOCIMIENTOS` a partir de ahora: cada **Bloque** (p. ej.
"Ciencia de Datos") es una carpeta, cada **Materia** (p. ej. "Machine Learning" o
"Simulación Estocástica") es una subcarpeta dentro de ese bloque, y cada **Tema** es su
propio archivo `.js` dentro de la carpeta de su materia:

```
js/data/conocimientos/
  ciencia-de-datos/
    machine-learning/
      regresion.js
      clasificacion.js
      clustering.js
    simulacion-estocastica/
      movimiento-browniano.js
      monte-carlo.js
  finanzas/
    valuacion/
      flujo-descontado.js
```

### 1. Crear un tema nuevo

Crea el archivo en la ruta `js/data/conocimientos/<bloque-id>/<materia-id>/<tema-id>.js`
(crea las carpetas si no existen) con este contenido:

```javascript
registrarTema(
  { id: "ciencia-de-datos", nombre: "Ciencia de Datos", icono: "chart" }, // Bloque
  { id: "simulacion-estocastica", nombre: "Simulación Estocástica" },     // Materia
  {
    id: "cadenas-de-markov",
    titulo: "Cadenas de Markov",
    orden: 30,               // 👈 controla la posición del tema en su materia
    descripcion: "Resumen corto de una o dos líneas.",
    // ...cualquier otro campo opcional, ver más abajo
  }
);
```

- Si el **bloque** (`ciencia-de-datos`) o la **materia** (`simulacion-estocastica`) ya
  existen porque otro tema los registró antes, `registrarTema` los reutiliza — no se
  duplican. Si no existen, los crea automáticamente. Por eso repites el nombre/icono del
  bloque y el nombre de la materia en cada archivo: es información redundante a propósito,
  para que cada archivo de tema sea autónomo y puedas moverlo, copiarlo o borrarlo sin
  tener que editar un archivo "padre" en otro lado.
- El `icono` del bloque solo hace falta indicarlo una vez (en cualquiera de sus temas);
  si lo repites en varios no pasa nada, simplemente se ignora después de la primera vez.

### 2. Registrar el archivo en `manifest.js`

Como es un sitio 100% estático, el navegador no puede "ver" qué archivos hay dentro de una
carpeta por sí solo — hay que decírselo. Por eso, después de crear el archivo del tema,
agrega **una línea** en `js/data/conocimientos/manifest.js`:

```javascript
window.ARCHIVOS_CONOCIMIENTOS = [
  // ...las que ya había...
  "js/data/conocimientos/ciencia-de-datos/simulacion-estocastica/cadenas-de-markov.js", // 👈 nueva
];
```

El **orden en que aparecen las líneas en `manifest.js` no importa** para el orden en
pantalla (para eso está el campo `orden` de cada tema) — este arreglo solo le dice al
sitio qué archivos existen para poder cargarlos.

Con esos dos pasos (crear el archivo del tema + agregar su línea en `manifest.js`) el
tema ya aparece en el sitio. No tocas `index.html` ni ningún otro archivo.

### 3. Controlar el orden de los temas — campo `orden`

Cada tema puede traer un campo `orden` (número). Dentro de cada materia, los temas se
muestran ordenados de menor a mayor según ese número. Si lo omites, el tema se coloca al
final. Recomendación: numera de 10 en 10 (`10, 20, 30...`) en vez de consecutivo
(`1, 2, 3...`) — así, si más adelante quieres insertar un tema entre el primero y el
segundo, le pones `orden: 15` sin tener que renumerar todos los demás.

### 4. Crear un Bloque o una Materia nueva

No hace falta ningún paso especial: solo crea el primer archivo de tema con el
`id`/`nombre` del bloque y de la materia que quieras (aunque no existan todavía) y
`registrarTema` los crea automáticamente la primera vez que aparecen. Por ejemplo, para
empezar un bloque "Ingeniería de Datos" completamente nuevo:

```javascript
// js/data/conocimientos/ingenieria-datos/pipelines/etl-vs-elt.js
registrarTema(
  { id: "ingenieria-datos", nombre: "Ingeniería de Datos", icono: "code" },
  { id: "pipelines", nombre: "Pipelines de datos" },
  {
    id: "etl-vs-elt",
    titulo: "ETL vs ELT",
    orden: 10,
    descripcion: "Explica en qué consiste cada enfoque...",
  }
);
```

Y agrega su línea en `manifest.js`, igual que cualquier otro tema. Iconos disponibles:
`database`, `chart`, `code`, `file`, `notebook`, `link`, `bike`, `camera`.

### 5. Campos disponibles dentro de un tema

Todos son **opcionales** — agrega solo los que necesites:

```javascript
{
  id: "clustering-jerarquico",
  titulo: "Clustering jerárquico",
  orden: 40,
  descripcion: "Resumen corto de una o dos líneas (opcional, va primero).",
  imagenes: ["assets/img/mi-imagen.png"],
  graficos: ["assets/img/mi-grafico.png"],
  codigo: [{ lenguaje: "python", contenido: "print('hola mundo')" }],
  tablas: [{ encabezados: ["A", "B"], filas: [["1", "2"], ["3", "4"]] }],
  enlaces: [{ texto: "Artículo relacionado", url: "https://..." }],
  pdfs: [{ titulo: "Paper original", url: "assets/img/paper.pdf" }],
  notebooks: [{ titulo: "Notebook de práctica", url: "https://colab.research.google.com/..." }],
  archivos: [{ nombre: "dataset.csv", url: "assets/img/dataset.csv" }],
  contenidoExtendido: "<h3>Sección larga</h3><p>HTML libre para explicar a fondo.</p>",
}
```

Al hacer clic en el tema dentro de la web, se abre una **página de detalle a pantalla
completa** mostrando automáticamente todo lo que hayas agregado. Tiene su propio scroll,
un botón "Volver", y queda enlazada al historial del navegador (compartible por link,
por ejemplo `tusitio.com/#tema/conocimientos/ciencia-de-datos/simulacion-estocastica/monte-carlo`).

**Importante:** el `id` de un tema/materia/bloque se usa tal cual en esa URL — usa
minúsculas y guiones, sin espacios ni acentos (`medidas-tendencia-central`, no
`Medidas de tendencia central`).

### 5.1. Temas largos con varias secciones (subtítulos) — campo `secciones`

Si un tema necesita varias partes, cada una con su propio subtítulo, usa el campo
opcional `secciones`: un arreglo de bloques, cada uno con la misma forma que el propio
tema (subtitulo, descripcion, imagenes, graficos, codigo, tablas, enlaces...). No hay
límite estricto; unas 10 secciones es un techo cómodo antes de que convenga dividir el
tema en dos.

```javascript
registrarTema(
  { id: "ciencia-de-datos", nombre: "Ciencia de Datos", icono: "chart" },
  { id: "machine-learning", nombre: "Machine Learning" },
  {
    id: "clustering-jerarquico",
    titulo: "Clustering jerárquico",
    orden: 40,
    descripcion: "Resumen corto de una o dos líneas (aparece antes de todo).",
    secciones: [
      { subtitulo: "¿Qué es?", descripcion: "Explicación del concepto..." },
      {
        subtitulo: "Cómo funciona el algoritmo",
        descripcion: "Paso a paso...",
        graficos: ["assets/img/dendrograma.png"],
      },
      {
        subtitulo: "Ejemplo en código",
        codigo: [{ lenguaje: "python", contenido: "from scipy.cluster.hierarchy import linkage" }],
      },
      // ...agrega tantas como necesites
    ],
  }
);
```

`secciones` se agrega **además** de `descripcion`/`imagenes`/`codigo`/etc. de nivel
superior del tema — puedes usar solo el modo simple, solo `secciones`, o combinar ambos:
la descripción corta como introducción y `secciones` para el desarrollo. El campo
`contenidoExtendido` (HTML libre) también está disponible dentro de cada sección.

---

## `PERFIL`, `CURSOS`, `HOBBIES` y `PROYECTOS`

Estos siguen editándose en **`js/data/contenido.js`**, exactamente igual que antes.

`CURSOS` y `HOBBIES` usan la misma estructura de árbol **Bloque > Materia > Tema** que
`CONOCIMIENTOS` (y el mismo comportamiento al hacer clic), pero como normalmente crecen
menos, siguen viviendo directamente en `contenido.js` en vez de por carpetas — les haces
`push` a `CURSOS`/`HOBBIES` con la forma de siempre. Si en algún momento alguna crece
mucho y quieres organizarla igual que Conocimientos (por carpetas), dime y lo armamos
igual.

### Agregar un proyecto nuevo

```javascript
PROYECTOS.push({
  id: "proyecto-3",
  nombre: "Nombre del proyecto",
  descripcion: "Breve descripción de una o dos líneas.",
  imagen: "assets/img/proyecto-3.png",
  tecnologias: ["Python", "Docker"],
  github: "https://github.com/tu-usuario/proyecto-3",
  demo: "https://tu-demo.com",     // deja "" si no tienes demo
  fecha: "2026",
});
```

### Agregar imágenes, PDFs o gráficos

1. Copia el archivo dentro de `assets/img/` (puedes crear subcarpetas, p. ej.
   `assets/img/ml/clustering-1.png`).
2. Usa esa ruta relativa en el campo correspondiente (`imagenes`, `graficos`, `pdfs`,
   `archivos`). No hay límite de imágenes por tema.

### Actualizar tus datos de perfil, redes y CV

Edita el objeto `PERFIL` en `contenido.js`: nombre, profesión, foto, historia, intereses,
tecnologías favoritas, correo, redes sociales y la ruta a tu CV en PDF.

---

## Componentes reutilizables

Si quieres cambiar cómo se ve una tarjeta (p. ej. el diseño de las tarjetas de proyecto),
edita su función en `js/components.js`. El cambio se aplica automáticamente a todo,
sin tocar el HTML ni repetir código.

## Modo oscuro / modo claro

El botón de sol/luna cambia el tema y recuerda la preferencia (guardada en
`localStorage`), respetando la preferencia del sistema la primera vez.

## Accesibilidad

- Etiquetas semánticas (`header`, `main`, `section`, `footer`, `nav`).
- Foco visible en todos los elementos interactivos.
- El modal atrapa el foco y se puede cerrar con `Esc`.
- Las animaciones respetan `prefers-reduced-motion`.

---

## Cómo desplegar en GitHub Pages

Sigue siendo un sitio **100% estático** (sin build ni frameworks) — la carpeta
`js/data/conocimientos/` con subcarpetas por bloque/materia y un archivo por tema no
cambia nada de esto: GitHub Pages sirve archivos estáticos tal cual estén organizados.

1. Crea un repositorio en GitHub (por ejemplo `mi-portafolio`).
2. Sube el contenido de esta carpeta a la raíz del repositorio:

   ```bash
   cd portfolio
   git init
   git add .
   git commit -m "Primera versión del portafolio"
   git branch -M main
   git remote add origin https://github.com/TU_USUARIO/mi-portafolio.git
   git push -u origin main
   ```

3. En GitHub, entra a **Settings → Pages**.
4. En "Build and deployment", selecciona **Deploy from a branch**.
5. Elige la rama `main` y la carpeta `/ (root)`.
6. Guarda. En un par de minutos tu portafolio estará disponible en:

   ```
   https://TU_USUARIO.github.io/mi-portafolio/
   ```

7. Cada `git push` con cambios (incluyendo archivos nuevos dentro de
   `js/data/conocimientos/`, mientras los agregues también a `manifest.js`) actualiza el
   sitio automáticamente.

---

## Próximos pasos sugeridos

- Reemplaza `PERFIL.fotoUrl` con tu foto real.
- Sustituye las imágenes SVG de ejemplo por tus propias capturas, diagramas, badges y
  fotos de tus hobbies.
- Ve agregando temas dentro de `js/data/conocimientos/` conforme avances — no hay
  límite de bloques, materias o temas.
- La sección "Habilidades" (`HABILIDADES` / `#habilidades`) queda en el HTML pero
  todavía no se renderiza desde `app.js` — dime si quieres que la active.
