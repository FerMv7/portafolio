/**
 * ============================================================
 *  APP.JS — punto de entrada
 * ============================================================
 *  1. Toma los datos de window.PORTFOLIO_DATA (contenido.js)
 *  2. Genera el HTML de cada sección usando components.js
 *  3. Inicializa comportamiento: tema, navegación, modal, etc.
 * ============================================================
 */

(function () {
  "use strict";

  const { PERFIL, CONOCIMIENTOS, CURSOS, HOBBIES, PROYECTOS } = window.PORTFOLIO_DATA;

  // Colecciones que usan el árbol Bloque > Materia > Tema y su vista de
  // detalle a página completa. Cada entrada mapea el id de "colección"
  // (usado en el HTML generado y en la URL) al arreglo de datos real.
  const COLECCIONES = {
    conocimientos: CONOCIMIENTOS,
    cursos: CURSOS,
    hobbies: HOBBIES,
  };

  /* ============================================================
   * 1. RENDER — HERO
   * ============================================================ */
  function renderHero() {
    const el = document.getElementById("hero-content");
    el.innerHTML = `
      <div class="hero__text reveal">
        <p class="eyebrow">${escaparHTML(PERFIL.profesion)}</p>
        <h1 class="hero__nombre">${escaparHTML(PERFIL.nombre)}</h1>
        <p class="hero__desc">${escaparHTML(PERFIL.descripcionCorta)}</p>
        <div class="hero__acciones">
          <a href="#contacto" class="btn btn--primario">Contactar</a>
          <a href="${PERFIL.contacto.cvUrl}" class="btn btn--outline" download>
            ${icono("download")} Descargar CV
          </a>
        </div>
        <div class="hero__redes">
          ${PERFIL.redes
            .map(
              (r) =>
                `<a href="${r.url}" target="_blank" rel="noopener" aria-label="${escaparHTML(r.nombre)}" class="social-link">${icono(r.icono)}</a>`
            )
            .join("")}
        </div>
      </div>
      <div class="hero__foto reveal">
        <img src="${PERFIL.fotoUrl}" alt="${escaparHTML(PERFIL.nombre)}" />
      </div>`;
  }

  /* ============================================================
   * 2. RENDER — SOBRE MÍ
   * ============================================================ */
  function renderSobreMi() {
    const el = document.getElementById("sobremi-content");
    const { sobreMi } = PERFIL;
    el.innerHTML = `
      <div class="sobremi__texto reveal">
        <h3>Mi historia</h3>
        <p>${escaparHTML(sobreMi.historia)}</p>
        <h3>Objetivos</h3>
        <p>${escaparHTML(sobreMi.objetivos)}</p>
      </div>
      <div class="sobremi__listas reveal">
        <div class="sobremi__bloque">
          <h4>Intereses</h4>
          <ul class="chip-list">
            ${sobreMi.intereses.map((i) => `<li>${escaparHTML(i)}</li>`).join("")}
          </ul>
        </div>
        <div class="sobremi__bloque">
          <h4>Tecnologías favoritas</h4>
          <div class="tag-list">${sobreMi.tecnologiasFavoritas.map(tarjetaBadge).join("")}</div>
        </div>
      </div>`;
  }

  /* ============================================================
   * 3. RENDER — árbol Bloque > Materia > Tema
   * ------------------------------------------------------------
   *  Usado por las tres secciones que comparten este patrón:
   *  Áreas de conocimiento, Cursos y Certificaciones, y Hobbies.
   * ============================================================ */
  function renderColeccion(datos, contenedorId, coleccion) {
    const el = document.getElementById(contenedorId);
    el.innerHTML = datos.map((bloque) => tarjetaBloque(bloque, coleccion)).join("");

    // Cada botón de materia abre la vista intermedia con sus temas
    el.querySelectorAll(".materia-boton").forEach((btn) => {
      btn.addEventListener("click", () => {
        const { coleccion: col, bloque, materia } = btn.dataset;
        irAMateria(col, bloque, materia, { pushState: true });
      });
    });
  }

  /* ============================================================
   * 5. RENDER — PROYECTOS
   * ============================================================ */
  function renderProyectos() {
    const el = document.getElementById("proyectos-content");
    el.innerHTML = PROYECTOS.map(tarjetaProyecto).join("");
  }


  /* ============================================================
   * 7. RENDER — CONTACTO
   * ============================================================ */
  function renderContacto() {
    const el = document.getElementById("contacto-content");
    el.innerHTML = `
      <div class="contacto__grid">
        <form class="contacto__form reveal" id="form-contacto" novalidate>
          <div class="campo">
            <label for="c-nombre">Nombre</label>
            <input id="c-nombre" name="nombre" type="text" required autocomplete="name" />
          </div>
          <div class="campo">
            <label for="c-email">Correo</label>
            <input id="c-email" name="email" type="email" required autocomplete="email" />
          </div>
          <div class="campo">
            <label for="c-mensaje">Mensaje</label>
            <textarea id="c-mensaje" name="mensaje" rows="5" required></textarea>
          </div>
          <button type="submit" class="btn btn--primario">Enviar mensaje</button>
          <p class="campo__ayuda" id="form-estado" role="status"></p>
        </form>
        <div class="contacto__info reveal">
          <a class="link-btn" href="mailto:${PERFIL.contacto.email}">${icono("mail")} ${escaparHTML(PERFIL.contacto.email)}</a>
          ${PERFIL.redes
            .filter((r) => r.icono !== "mail")
            .map((r) => `<a class="link-btn" href="${r.url}" target="_blank" rel="noopener">${icono(r.icono)} ${escaparHTML(r.nombre)}</a>`)
            .join("")}
          <a class="link-btn" href="${PERFIL.contacto.cvUrl}" download>${icono("download")} Descargar CV</a>
        </div>
      </div>`;

    const form = document.getElementById("form-contacto");
    form.addEventListener("submit", (ev) => {
      ev.preventDefault();
      const nombre = form.nombre.value.trim();
      const email = form.email.value.trim();
      const mensaje = form.mensaje.value.trim();
      const estado = document.getElementById("form-estado");

      if (!nombre || !email || !mensaje) {
        estado.textContent = "Completa todos los campos antes de enviar.";
        return;
      }
      // No hay backend: abrimos el cliente de correo con los datos precargados.
      const asunto = encodeURIComponent(`Contacto desde el portafolio — ${nombre}`);
      const cuerpo = encodeURIComponent(`${mensaje}\n\n— ${nombre} (${email})`);
      window.location.href = `mailto:${PERFIL.contacto.email}?subject=${asunto}&body=${cuerpo}`;
      estado.textContent = "Abriendo tu cliente de correo…";
    });
  }

  /* ============================================================
   * MODAL — lightbox de imágenes (galerías dentro de un tema)
   * ============================================================ */
  const modal = document.getElementById("modal");
  const modalTitulo = document.getElementById("modal-titulo");
  const modalCuerpo = document.getElementById("modal-cuerpo");
  let ultimoFocoAntesDeModal = null;

  function abrirModal({ titulo, cuerpo }) {
    modalTitulo.textContent = titulo;
    modalCuerpo.innerHTML = cuerpo;
    ultimoFocoAntesDeModal = document.activeElement;
    modal.classList.add("is-abierto");
    modal.querySelector(".modal__cerrar").focus();
  }

  function cerrarModal() {
    modal.classList.remove("is-abierto");
    modalCuerpo.innerHTML = "";
    if (ultimoFocoAntesDeModal) ultimoFocoAntesDeModal.focus();
  }

  function abrirModalImagen(src) {
    abrirModal({
      titulo: "Imagen",
      cuerpo: `<img class="modal__imagen-grande" src="${src}" alt="" />`,
    });
  }

  // Cualquier botón con data-modal-img (galerías) abre la imagen en grande
  function enlazarGaleriaModal(contenedor) {
    contenedor.querySelectorAll("[data-modal-img]").forEach((btn) => {
      btn.addEventListener("click", (ev) => {
        ev.stopPropagation();
        abrirModalImagen(btn.dataset.modalImg);
      });
    });
  }

  modal.addEventListener("click", (ev) => {
    if (ev.target.matches("[data-modal-cerrar]")) cerrarModal();
  });
  document.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape" && modal.classList.contains("is-abierto")) cerrarModal();
  });

  /* ============================================================
   * VISTA DE DETALLE — página completa para un tema
   * ------------------------------------------------------------
   * En vez de un modal pequeño, un tema se abre como una "página"
   * propia dentro del sitio: ocupa toda la ventana, tiene su
   * propio scroll y un botón "Volver". Queda enlazada al historial
   * del navegador (#tema/bloque/materia/tema-id), así que el botón
   * Atrás del navegador, o compartir el link, también funcionan.
   * ============================================================ */
  const vistaDetalle = document.getElementById("vista-detalle");
  const vistaDetalleCuerpo = document.getElementById("vista-detalle-cuerpo");
  const vistaDetalleMigas = document.getElementById("vista-detalle-migas");
  const vistaDetalleVolver = document.getElementById("vista-detalle-volver");
  const vistaDetalleVolverTexto = document.getElementById("vista-detalle-volver-texto");
  let scrollPrevioAVista = 0;

  // Texto del botón "Volver" y ruta de origen según la sección de la que
  // venga el tema, para que siempre diga a dónde regresa realmente.
  const ORIGEN_COLECCION = {
    conocimientos: "Volver a Áreas de conocimiento",
    cursos: "Volver a Cursos y Certificaciones",
    hobbies: "Volver a Hobbies",
  };

  function buscarTema(coleccion, bloqueId, materiaId, temaId) {
    const datos = COLECCIONES[coleccion];
    if (!datos) return null;
    const bloqueObj = datos.find((b) => b.id === bloqueId);
    if (!bloqueObj) return null;
    const materiaObj = bloqueObj.materias.find((m) => m.id === materiaId);
    if (!materiaObj) return null;
    const temaObj = materiaObj.temas.find((t) => t.id === temaId);
    if (!temaObj) return null;
    return { coleccion, bloqueObj, materiaObj, temaObj };
  }

  // Igual que buscarTema, pero se detiene en la Materia: se usa para la
  // vista intermedia que lista los temas de una materia, sin abrir un
  // tema en concreto todavía.
  function buscarMateria(coleccion, bloqueId, materiaId) {
    const datos = COLECCIONES[coleccion];
    if (!datos) return null;
    const bloqueObj = datos.find((b) => b.id === bloqueId);
    if (!bloqueObj) return null;
    const materiaObj = bloqueObj.materias.find((m) => m.id === materiaId);
    if (!materiaObj) return null;
    return { coleccion, bloqueObj, materiaObj };
  }

  function pintarVistaDetalle({ coleccion, bloqueObj, materiaObj, temaObj }) {
    vistaDetalleVolverTexto.textContent = ORIGEN_COLECCION[coleccion] || "Volver";
    vistaDetalleMigas.textContent = `${bloqueObj.nombre} / ${materiaObj.nombre}`;
    vistaDetalleCuerpo.innerHTML = `
      <h1 class="vista-detalle__titulo">${escaparHTML(temaObj.titulo)}</h1>
      ${contenidoTema(temaObj)}`;
    enlazarGaleriaModal(vistaDetalleCuerpo);
  }

  // Vista intermedia: lista de temas de una Materia. Comparte el mismo
  // panel a página completa que la vista de detalle de un tema; cada
  // botón de tema que se pinta aquí abre después su propio contenido.
  function pintarVistaMateria({ coleccion, bloqueObj, materiaObj }) {
    vistaDetalleVolverTexto.textContent = ORIGEN_COLECCION[coleccion] || "Volver";
    vistaDetalleMigas.textContent = bloqueObj.nombre;
    vistaDetalleCuerpo.innerHTML = `
      <h1 class="vista-detalle__titulo">${escaparHTML(materiaObj.nombre)}</h1>
      ${listaTemasMateria(materiaObj, coleccion, bloqueObj.id)}`;

    vistaDetalleCuerpo.querySelectorAll(".tema-nodo").forEach((btn) => {
      btn.addEventListener("click", () => {
        const { coleccion: col, bloque, materia, tema } = btn.dataset;
        irATema(col, bloque, materia, tema, { pushState: true });
      });
    });
  }

  // Abre (o mantiene abierto) el panel a página completa. Si ya estaba
  // abierto —por ejemplo, al pasar de la lista de temas de una Materia
  // al detalle de un Tema— no vuelve a guardar el scroll previo, para
  // que "Volver" hasta el final regrese al punto original de la página.
  function mostrarPanelVista() {
    if (!vistaDetalle.classList.contains("is-abierta")) {
      scrollPrevioAVista = window.scrollY;
    }
    vistaDetalle.classList.add("is-abierta");
    vistaDetalle.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
    vistaDetalle.scrollTop = 0;
  }

  function abrirVistaDetalle(datos) {
    pintarVistaDetalle(datos);
    mostrarPanelVista();
  }

  function abrirVistaMateria(datos) {
    pintarVistaMateria(datos);
    mostrarPanelVista();
  }

  function cerrarVistaDetalle() {
    vistaDetalle.classList.remove("is-abierta");
    vistaDetalle.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
    window.scrollTo({ top: scrollPrevioAVista });
  }

  // Navega a un tema. Con pushState:true agrega una entrada nueva al
  // historial (uso normal, clic en un nodo); con pushState:false solo
  // actualiza la vista (uso al cargar la página o al navegar con Atrás).
  function irATema(coleccion, bloqueId, materiaId, temaId, { pushState }) {
    const datos = buscarTema(coleccion, bloqueId, materiaId, temaId);
    if (!datos) return;
    if (pushState) {
      history.pushState(
        { tema: [coleccion, bloqueId, materiaId, temaId] },
        "",
        `#tema/${coleccion}/${bloqueId}/${materiaId}/${temaId}`
      );
    }
    abrirVistaDetalle(datos);
  }

  // Navega a la vista intermedia de una Materia (lista de sus temas).
  // Misma lógica de historial que irATema.
  function irAMateria(coleccion, bloqueId, materiaId, { pushState }) {
    const datos = buscarMateria(coleccion, bloqueId, materiaId);
    if (!datos) return;
    if (pushState) {
      history.pushState(
        { materia: [coleccion, bloqueId, materiaId] },
        "",
        `#materia/${coleccion}/${bloqueId}/${materiaId}`
      );
    }
    abrirVistaMateria(datos);
  }

  vistaDetalleVolver.addEventListener("click", () => {
    // Si llegamos con pushState (desde un tema o desde la lista de temas
    // de una materia), "Atrás" del navegador regresa un paso de forma
    // natural: de un tema vuelve a la lista de temas de su materia, y de
    // ahí vuelve a cerrar el panel. Si no hay historial nuestro, cerramos directo.
    if (location.hash.startsWith("#tema/") || location.hash.startsWith("#materia/")) {
      history.back();
    } else {
      cerrarVistaDetalle();
    }
  });

  document.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape" && vistaDetalle.classList.contains("is-abierta")) {
      vistaDetalleVolver.click();
    }
  });

  // Sincroniza la vista con la URL: soporta el botón Atrás/Adelante del
  // navegador y abrir un tema directamente desde un link compartido.
  function sincronizarConHash() {
    const matchTema = location.hash.match(/^#tema\/([^/]+)\/([^/]+)\/([^/]+)\/([^/]+)$/);
    if (matchTema) {
      const [, coleccion, bloqueId, materiaId, temaId] = matchTema;
      const datos = buscarTema(coleccion, bloqueId, materiaId, temaId);
      if (datos) {
        abrirVistaDetalle(datos);
        return;
      }
    }

    const matchMateria = location.hash.match(/^#materia\/([^/]+)\/([^/]+)\/([^/]+)$/);
    if (matchMateria) {
      const [, coleccion, bloqueId, materiaId] = matchMateria;
      const datos = buscarMateria(coleccion, bloqueId, materiaId);
      if (datos) {
        abrirVistaMateria(datos);
        return;
      }
    }

    cerrarVistaDetalle();
  }

  window.addEventListener("popstate", sincronizarConHash);

  /* ============================================================
   * TEMA CLARO / OSCURO
   * ============================================================ */
  function initTema() {
    const btn = document.getElementById("boton-tema");
    const guardado = localStorage.getItem("portfolio-tema");
    const prefiereOscuro = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const inicial = guardado || (prefiereOscuro ? "oscuro" : "claro");
    aplicarTema(inicial);

    btn.addEventListener("click", () => {
      const actual = document.documentElement.dataset.tema;
      const nuevo = actual === "oscuro" ? "claro" : "oscuro";
      aplicarTema(nuevo);
      localStorage.setItem("portfolio-tema", nuevo);
    });
  }

  function aplicarTema(tema) {
    document.documentElement.dataset.tema = tema;
    const btn = document.getElementById("boton-tema");
    btn.innerHTML = tema === "oscuro" ? icono("sun") : icono("moon");
    btn.setAttribute("aria-label", tema === "oscuro" ? "Activar modo claro" : "Activar modo oscuro");
  }

  /* ============================================================
   * NAVEGACIÓN — menú móvil, scroll suave, indicador de sección
   * ============================================================ */
  function initNavegacion() {
    const toggle = document.getElementById("nav-toggle");
    const menu = document.getElementById("nav-menu");

    toggle.addEventListener("click", () => {
      const abierto = menu.classList.toggle("is-abierto");
      toggle.setAttribute("aria-expanded", String(abierto));
    });

    menu.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => {
        menu.classList.remove("is-abierto");
        toggle.setAttribute("aria-expanded", "false");
      })
    );

    // Indicador de sección activa mediante IntersectionObserver
    const enlaces = [...menu.querySelectorAll("a")];
    const secciones = enlaces
      .map((a) => document.querySelector(a.getAttribute("href")))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) {
            enlaces.forEach((a) => a.classList.remove("is-activo"));
            const activo = enlaces.find((a) => a.getAttribute("href") === `#${entrada.target.id}`);
            if (activo) activo.classList.add("is-activo");
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    secciones.forEach((s) => observer.observe(s));

    // Barra de progreso de scroll
    const barra = document.getElementById("progreso-scroll");
    window.addEventListener("scroll", () => {
      const alto = document.documentElement.scrollHeight - window.innerHeight;
      const porcentaje = alto > 0 ? (window.scrollY / alto) * 100 : 0;
      barra.style.width = `${porcentaje}%`;
    });

    // Botón "volver arriba"
    const botonArriba = document.getElementById("boton-arriba");
    window.addEventListener("scroll", () => {
      botonArriba.classList.toggle("es-visible", window.scrollY > 600);
    });
    botonArriba.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ============================================================
   * ANIMACIONES DE APARICIÓN AL HACER SCROLL
   * ============================================================ */
  function initRevelado() {
    const elementos = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) {
            entrada.target.classList.add("is-visible");
            observer.unobserve(entrada.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    elementos.forEach((el) => observer.observe(el));
  }

  /* ============================================================
   * INIT
   * ============================================================ */
  document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("anio-actual").textContent = new Date().getFullYear();

    renderHero();
    renderSobreMi();
    renderColeccion(CONOCIMIENTOS, "conocimientos-content", "conocimientos");
    renderColeccion(CURSOS, "cursos-content", "cursos");
    renderColeccion(HOBBIES, "hobbies-content", "hobbies");
    renderProyectos();
    renderContacto();

    initTema();
    initNavegacion();
    initRevelado();
    sincronizarConHash();
  });
})();
