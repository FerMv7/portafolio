/**
 * ============================================================
 *  CARGADOR DE CONOCIMIENTOS — registro por carpetas
 * ============================================================
 *  No necesitas editar este archivo para agregar contenido.
 *
 *  Define `registrarTema(bloque, materia, tema)`, la función que
 *  usa cada archivo de tema (uno por archivo, dentro de carpetas
 *  js/data/conocimientos/<bloque>/<materia>/<tema>.js) para
 *  agregarse solo a CONOCIMIENTOS, sin que tengas que buscar el
 *  bloque/materia correcto a mano ni preocuparte por duplicarlo:
 *  si el bloque o la materia ya existen (porque otro tema ya los
 *  creó), simplemente se reutilizan.
 *
 *  Debe cargarse DESPUÉS de contenido.js (que declara el arreglo
 *  CONOCIMIENTOS) y ANTES que cualquier archivo de tema.
 * ============================================================
 */

function _obtenerBloque(id, nombre, icono) {
  let bloque = CONOCIMIENTOS.find((b) => b.id === id);
  if (!bloque) {
    bloque = { id, nombre, icono, materias: [] };
    CONOCIMIENTOS.push(bloque);
  }
  return bloque;
}

function _obtenerMateria(bloque, id, nombre) {
  let materia = bloque.materias.find((m) => m.id === id);
  if (!materia) {
    materia = { id, nombre, temas: [] };
    bloque.materias.push(materia);
  }
  return materia;
}

/**
 * registrarTema(bloque, materia, tema)
 *
 * bloque:  { id, nombre, icono }
 *          El icono solo hace falta indicarlo la primera vez que
 *          aparece ese bloque (en los siguientes temas del mismo
 *          bloque puedes repetirlo o dejarlo, no importa).
 *
 * materia: { id, nombre }
 *
 * tema:    el objeto de tema de siempre — titulo, descripcion,
 *          imagenes, graficos, codigo, tablas, enlaces, pdfs,
 *          notebooks, archivos, contenidoExtendido, secciones —
 *          más un campo nuevo y opcional:
 *
 *          orden: número que decide en qué posición aparece este
 *          tema dentro de su materia (1 va primero, 2 después,
 *          etc). Si lo omites, el tema se coloca al final.
 *          Puedes dejar "huecos" (10, 20, 30...) para poder
 *          insertar temas nuevos entre medio más adelante sin
 *          tener que renumerar todo.
 */
function registrarTema(bloque, materia, tema) {
  const b = _obtenerBloque(bloque.id, bloque.nombre, bloque.icono);
  const m = _obtenerMateria(b, materia.id, materia.nombre);
  m.temas.push(tema);
  m.temas.sort((a, z) => (a.orden ?? 9999) - (z.orden ?? 9999));
}
