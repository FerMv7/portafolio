/**
 * ============================================================
 *  COMPONENTES REUTILIZABLES
 * ============================================================
 *  Cada función recibe datos y devuelve un string de HTML.
 *  No hay HTML duplicado: cualquier tarjeta nueva (proyecto,
 *  tema de conocimiento/curso/hobby...) se genera siempre desde aquí.
 * ============================================================
 */

/* ---------------- Iconos SVG en línea (sin dependencias) ---------------- */
const ICONOS = {
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 6h18v12H3z"/><path d="M3 7l9 6 9-6"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5A2.5 2.5 0 1 0 5 8.5a2.5 2.5 0 0 0-.02-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.6c0-1.34-.02-3.06-1.87-3.06-1.87 0-2.16 1.46-2.16 2.96V21H9z"/></svg>',
  github: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-3.16 19.5c.5.1.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.46-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.55-1.11-4.55-4.93 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.91-1.3 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.83-2.34 4.68-4.57 4.92.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2z"/></svg>',
  download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3v12"/><path d="M7 10l5 5 5-5"/><path d="M4 19h16"/></svg>',
  external: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14 4h6v6"/><path d="M10 14L20 4"/><path d="M19 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h6"/></svg>',
  code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M8 6l-6 6 6 6"/><path d="M16 6l6 6-6 6"/></svg>',
  file: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 2h9l5 5v15H6z"/><path d="M15 2v5h5"/></svg>',
  chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 20V10"/><path d="M12 20V4"/><path d="M20 20v-7"/></svg>',
  database: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5"/><path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3"/></svg>',
  sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
  moon: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg>',
  arrowUp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 19V5"/><path d="M5 12l7-7 7 7"/></svg>',
  close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  chevron: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 6l6 6-6 6"/></svg>',
  link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M9 15l6-6"/><path d="M13 5l1.5-1.5a3.5 3.5 0 0 1 5 5L18 10"/><path d="M11 19l-1.5 1.5a3.5 3.5 0 0 1-5-5L6 14"/></svg>',
  notebook: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 3v18M8 8h8M8 12h8M8 16h5"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  bike: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="6" cy="17" r="3.5"/><circle cx="18" cy="17" r="3.5"/><path d="M6 17l4-8h5l3 8"/><path d="M10 9h4"/><path d="M14 9l2.5 5"/><circle cx="14" cy="6" r="1.4" fill="currentColor" stroke="none"/></svg>',
  camera: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 8h3l2-2.5h6L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.5" r="3.6"/></svg>',
};

function icono(nombre, claseExtra = "") {
  return `<span class="icono ${claseExtra}" aria-hidden="true">${ICONOS[nombre] || ""}</span>`;
}

/* Escapa texto para insertarlo de forma segura dentro de atributos/HTML */
function escaparHTML(texto = "") {
  const div = document.createElement("div");
  div.textContent = texto;
  return div.innerHTML;
}

/* ---------------- Tarjeta de habilidad / tecnología (badge) ---------------- */
function tarjetaBadge(texto) {
  return `<span class="badge">${escaparHTML(texto)}</span>`;
}

/* ---------------- Tarjeta de proyecto ---------------- */
function tarjetaProyecto(p) {
  return `
    <article class="card card--proyecto reveal">
      <div class="card__media">
        <img src="${p.imagen}" alt="Captura del proyecto ${escaparHTML(p.nombre)}" loading="lazy" />
        <span class="card__fecha">${escaparHTML(p.fecha || "")}</span>
      </div>
      <div class="card__body">
        <h3 class="card__title">${escaparHTML(p.nombre)}</h3>
        <p class="card__text">${escaparHTML(p.descripcion)}</p>
        <div class="tag-list">
          ${(p.tecnologias || []).map(tarjetaBadge).join("")}
        </div>
      </div>
      <div class="card__footer">
        ${p.github ? `<a class="link-btn" href="${p.github}" target="_blank" rel="noopener">${icono("github")} Código</a>` : ""}
        ${p.demo ? `<a class="link-btn" href="${p.demo}" target="_blank" rel="noopener">${icono("external")} Demo</a>` : ""}
      </div>
    </article>`;
}

/* ---------------- Bloque de contenido reutilizable ----------------
 * Recibe cualquier objeto que tenga imágenes/gráficos/código/tablas/
 * contenidoExtendido/enlaces/pdfs/notebooks/archivos y arma el HTML
 * correspondiente. Es el mismo bloque tanto si viene directo de un
 * tema (modo simple, como antes) como si viene de una entrada dentro
 * de `tema.secciones` (modo con varios subtítulos, ver más abajo) —
 * así no hay HTML duplicado entre los dos modos.
 * ------------------------------------------------------------------ */
function bloqueDeContenido(obj) {
  let html = "";

  if (obj.imagenes && obj.imagenes.length) {
    html += `<div class="detalle__seccion"><h4>Imágenes</h4><div class="mini-gallery">${obj.imagenes
      .map((src) => `<button class="mini-gallery__item" data-modal-img="${src}"><img src="${src}" alt="" loading="lazy"/></button>`)
      .join("")}</div></div>`;
  }

  if (obj.graficos && obj.graficos.length) {
    html += `<div class="detalle__seccion"><h4>Gráficos</h4><div class="mini-gallery">${obj.graficos
      .map((src) => `<button class="mini-gallery__item" data-modal-img="${src}"><img src="${src}" alt="" loading="lazy"/></button>`)
      .join("")}</div></div>`;
  }

  if (obj.codigo && obj.codigo.length) {
    html += `<div class="detalle__seccion"><h4>Código</h4>${obj.codigo
      .map(
        (c) =>
          `<pre class="code-block"><code data-lenguaje="${escaparHTML(c.lenguaje || "")}">${escaparHTML(c.contenido)}</code></pre>`
      )
      .join("")}</div>`;
  }

  if (obj.tablas && obj.tablas.length) {
    html += `<div class="detalle__seccion"><h4>Tablas</h4>${obj.tablas
      .map(
        (t) => `
        <div class="table-wrap">
          <table>
            <thead><tr>${t.encabezados.map((h) => `<th>${escaparHTML(h)}</th>`).join("")}</tr></thead>
            <tbody>${t.filas
              .map((fila) => `<tr>${fila.map((celda) => `<td>${escaparHTML(celda)}</td>`).join("")}</tr>`)
              .join("")}</tbody>
          </table>
        </div>`
      )
      .join("")}</div>`;
  }

  // Texto libre adicional: permite explicar un tema con más profundidad,
  // con varios párrafos o subtítulos en HTML simple ya formateado.
  if (obj.contenidoExtendido) {
    html += `<div class="detalle__seccion detalle__extendido">${obj.contenidoExtendido}</div>`;
  }

  const enlacesExtra = [
    ...((obj.enlaces || []).map((e) => ({ texto: e.texto, url: e.url, ic: "link" }))),
    ...((obj.pdfs || []).map((p) => ({ texto: p.titulo, url: p.url, ic: "file" }))),
    ...((obj.notebooks || []).map((n) => ({ texto: n.titulo, url: n.url, ic: "notebook" }))),
    ...((obj.archivos || []).map((a) => ({ texto: a.nombre, url: a.url, ic: "file" }))),
  ];

  if (enlacesExtra.length) {
    html += `<div class="detalle__seccion modal__enlaces">${enlacesExtra
      .map((e) => `<a class="link-btn" href="${e.url}" target="_blank" rel="noopener">${icono(e.ic)} ${escaparHTML(e.texto)}</a>`)
      .join("")}</div>`;
  }

  return html;
}

/* ---------------- Una "sección" con subtítulo dentro de un TEMA ----------------
 * Cada elemento de `tema.secciones` es un bloque independiente con su
 * propio subtítulo + descripción, y opcionalmente sus propias imágenes,
 * gráficos, código, tablas y enlaces — igual que el propio tema, pero
 * repetible tantas veces como haga falta (pensado para ~10 como techo
 * cómodo, aunque no hay límite real).
 * ------------------------------------------------------------------ */
function contenidoSeccion(sec) {
  let html = `<div class="detalle__bloque-seccion">`;
  if (sec.subtitulo) {
    html += `<h3 class="detalle__subtitulo">${escaparHTML(sec.subtitulo)}</h3>`;
  }
  if (sec.descripcion) {
    html += `<p class="vista-detalle__descripcion">${escaparHTML(sec.descripcion)}</p>`;
  }
  html += bloqueDeContenido(sec);
  html += `</div>`;
  return html;
}

/* ---------------- Contenido enriquecido de un TEMA ----------------
 * Se usa para llenar la vista de detalle a página completa de un tema
 * (ver "vista-detalle" en app.js). Todos los campos son opcionales:
 * cualquiera que falte simplemente no genera esa sección.
 *
 * Dos modos, que se pueden combinar sin problema:
 *
 *  1. MODO SIMPLE (como antes): imagenes/graficos/codigo/tablas/
 *     enlaces/... puestos directo en el tema. Ideal para temas cortos
 *     de una sola idea.
 *
 *  2. MODO CON SECCIONES: un arreglo `tema.secciones` con varios
 *     bloques, cada uno con su propio subtítulo + descripción (y sus
 *     propias imágenes/gráficos/código/tablas/enlaces si se necesitan).
 *     Ideal para apuntes largos con varias partes.
 * ------------------------------------------------------------------ */
function contenidoTema(tema) {
  let html = tema.descripcion
    ? `<p class="vista-detalle__descripcion">${escaparHTML(tema.descripcion)}</p>`
    : "";

  // Contenido de nivel superior del tema (modo simple).
  html += bloqueDeContenido(tema);

  // Secciones con subtítulo propio (modo con secciones).
  if (tema.secciones && tema.secciones.length) {
    html += tema.secciones.map(contenidoSeccion).join("");
  }

  return html;
}

/* ---------------- Árbol de tarjetas Bloque > Materia > Tema ----------------
 * Este es el mismo componente que usan las secciones "Áreas de
 * conocimiento", "Cursos y Certificaciones" y "Hobbies": cada una le
 * pasa su propio arreglo de datos y un id de `coleccion` (por ejemplo
 * "conocimientos", "cursos" o "hobbies"), que queda grabado en el botón
 * de cada tema (data-coleccion) para que app.js sepa en qué arreglo
 * buscar el contenido al hacer clic.
 * -------------------------------------------------------------------- */
/* ---------------- Botón de Tema (dentro de la vista de una Materia) ----------------
 * Se usa dentro de la vista intermedia que se abre al hacer clic en una
 * Materia (ver "vista-materia" en app.js). Al hacer clic aquí, ahora sí
 * se abre la vista de detalle a página completa con el contenido del tema.
 * ------------------------------------------------------------------ */
function nodoTema(tema, coleccion, bloqueId, materiaId) {
  return `
    <button class="tema-nodo" data-coleccion="${coleccion}" data-bloque="${bloqueId}" data-materia="${materiaId}" data-tema="${tema.id}">
      <span class="tema-nodo__punto"></span>
      <span class="tema-nodo__texto">${escaparHTML(tema.titulo)}</span>
      ${icono("chevron", "tema-nodo__flecha")}
    </button>`;
}

/* ---------------- Lista de temas de una Materia ----------------
 * Contenido de la vista intermedia que se abre al hacer clic en una
 * Materia: un listado de sus temas, cada uno abre después su propia
 * vista de detalle a página completa (ver irAMateria/irATema en app.js).
 * ------------------------------------------------------------------ */
function listaTemasMateria(materiaObj, coleccion, bloqueId) {
  if (!materiaObj.temas || !materiaObj.temas.length) {
    return `<p class="vista-detalle__descripcion">Todavía no hay temas agregados en esta materia.</p>`;
  }
  return `
    <div class="tema-lista">
      ${materiaObj.temas.map((t) => nodoTema(t, coleccion, bloqueId, materiaObj.id)).join("")}
    </div>`;
}

/* ---------------- Botón de Materia (dentro de un Bloque) ----------------
 * Esto es lo que se ve directamente dentro de cada tarjeta de Bloque
 * (Arquitectura de Datos, Finanzas, Ciencia de Datos...). Al hacer clic
 * en una Materia (por ejemplo "Estadística" o "Bases de Datos") se abre
 * la vista intermedia con el listado de sus temas, no el contenido del
 * tema directamente.
 * ------------------------------------------------------------------ */
function nodoMateria(materia, coleccion, bloqueId) {
  return `
    <button class="materia-boton" data-coleccion="${coleccion}" data-bloque="${bloqueId}" data-materia="${materia.id}">
      <span class="materia-boton__punto"></span>
      <span class="materia-boton__texto">${escaparHTML(materia.nombre)}</span>
      ${icono("chevron", "materia-boton__flecha")}
    </button>`;
}

/* ---------------- Tarjeta de Bloque ----------------
 * Muestra únicamente las Materias del bloque (ej. "Estadística",
 * "Probabilidad", "Bases de Datos"); los temas ya no aparecen aquí,
 * sino dentro de la vista intermedia de cada Materia.
 * ------------------------------------------------------------------ */
function tarjetaBloque(bloque, coleccion) {
  return `
    <section class="bloque-card reveal" id="bloque-${bloque.id}">
      <header class="bloque-card__header">
        ${icono(bloque.icono || "database", "bloque-card__icono")}
        <h3>${escaparHTML(bloque.nombre)}</h3>
      </header>
      <div class="bloque-card__materias">
        ${bloque.materias.map((m) => nodoMateria(m, coleccion, bloque.id)).join("")}
      </div>
    </section>`;
}
