/**Portafolio
 * ============================================================
 *  ARCHIVO DE CONTENIDO (base)
 * ============================================================
 *  Aquí viven PERFIL, CURSOS, HOBBIES y PROYECTOS.
 *
 *  "Áreas de conocimiento" (CONOCIMIENTOS) ya NO vive en este
 *  archivo: cada TEMA vive en su propio archivo dentro de
 *  js/data/conocimientos/<bloque>/<materia>/<tema>.js. Aquí solo
 *  se declara el arreglo vacío; _cargador.js y cada archivo de
 *  tema lo van llenando (ver ese archivo y el README.md).
 *
 *  Consulta el README.md para ejemplos detallados de cómo
 *  agregar bloques, materias, temas, proyectos, etc.
 * ============================================================
 */

/* ------------------------------------------------------------
 * 1. PERFIL — datos generales que alimentan el Hero, "Sobre mí"
 *    y la sección de Contacto.
 * ---------------------------------------------------------- */
const PERFIL = {
  nombre: "Fernando Morales Velasco",
  profesion: "Data Architect & Data Scientist",
  fotoUrl: "assets/img/perfil.jpg", // tu foto real — se muestra en el Hero (sección "Inicio")
  descripcionCorta:
    "Diseño arquitecturas de datos confiables y modelos analíticos que convierten información dispersa en decisiones de negocio.",

  sobreMi: {
    historia:
      "Orgullosamente egresado de la licenciatura en Matematicas Aplicadas Y Computación dónde formalice un conocimiento solido en Matematicas avanzadas con un gusto particular por la Estadistica y la Probabilidad usando la Computadora para realizar estos calculos avanzados para resolver proponer soluciones resolver problemas y entender el presente para calcular el futuro.",
    objetivos:
      "Describe hacia dónde quieres llevar tu carrera: los retos que buscas, el tipo de proyectos que te interesan, el impacto que quieres generar.",
    intereses: [
      "Arquitectura de datos en la nube",
      "Modelos predictivos aplicados a finanzas",
      "Visualización de datos",
      "Automatización de pipelines",
    ],
    tecnologiasFavoritas: [
      "Python",
      "SQL",
      "PostgreSQL",
      "Power BI",
      "Docker",
      "Git",
    ],
  },

  contacto: {
    email: "fernando.13mvv@gmail.com",
    cvUrl: "assets/img/CV.pdf", // coloca aquí tu CV en PDF
  },

  redes: [
    { nombre: "LinkedIn", url: "https://www.linkedin.com/in/fernando-morales-860b6520b/", icono: "linkedin" },
    { nombre: "GitHub", url: "https://github.com/tu-usuario", icono: "github" },
    { nombre: "Email", url: "fernando.13mvv@gmail.com", icono: "mail" },
  ],
};

/* ------------------------------------------------------------
 * 2. CONOCIMIENTOS — estructura jerárquica:
 *
 *    Bloque
 *      └── Materia
 *            └── Tema
 *
 *    Este arreglo empieza vacío a propósito: cada TEMA vive en su
 *    propio archivo dentro de:
 *
 *      js/data/conocimientos/<bloque-id>/<materia-id>/<tema-id>.js
 *
 *    y ese archivo llama a registrarTema(bloque, materia, tema)
 *    (definido en _cargador.js) para agregarse solo. Revisa el
 *    README.md para la lista completa de campos disponibles en
 *    un tema (incluyendo `orden` y `secciones`).
 * ---------------------------------------------------------- */
const CONOCIMIENTOS = [];

/* ------------------------------------------------------------
 * 3. CURSOS — sección propia "Cursos y Certificaciones".
 *    Usa la MISMA estructura de árbol que CONOCIMIENTOS
 *    (Bloque > Materia > Tema), así que se agrega y se navega
 *    exactamente igual — solo vive en su propia sección de la
 *    página en vez de dentro de "Áreas de conocimiento".
 * ---------------------------------------------------------- */
const CURSOS = [
  {
    id: "certificaciones-profesionales",
    nombre: "Certificaciones profesionales",
    icono: "file",
    materias: [
      {
        id: "credenciales",
        nombre: "Credenciales vigentes",
        temas: [
          {
            id: "aws-data-analytics",
            titulo: "AWS Certified Data Analytics",
            descripcion:
              "Certificación enfocada en diseñar e implementar servicios de analítica de datos en AWS, cubriendo ingesta, almacenamiento, procesamiento, análisis y visualización.",
            tablas: [
              {
                encabezados: ["Institución", "Fecha", "Vigencia"],
                filas: [["Amazon Web Services", "2025", "3 años"]],
              },
            ],
            imagenes: ["assets/img/placeholder-badge.svg"],
            enlaces: [{ texto: "Verificar credencial", url: "#" }],
            pdfs: [{ titulo: "Certificado (PDF)", url: "assets/img/CV.pdf" }],
          },
          {
            id: "google-data-engineer",
            titulo: "Google Professional Data Engineer",
            descripcion:
              "Certificación centrada en diseñar, construir, operar y asegurar sistemas de procesamiento de datos en Google Cloud Platform.",
            tablas: [
              {
                encabezados: ["Institución", "Fecha", "Vigencia"],
                filas: [["Google Cloud", "2024", "2 años"]],
              },
            ],
            enlaces: [{ texto: "Verificar credencial", url: "#" }],
          },
        ],
      },
    ],
  },
  {
    id: "cursos-especializados",
    nombre: "Cursos especializados",
    icono: "notebook",
    materias: [
      {
        id: "programas",
        nombre: "Programas y cursos",
        temas: [
          {
            id: "deep-learning-specialization",
            titulo: "Deep Learning Specialization",
            descripcion:
              "Programa de cinco cursos sobre redes neuronales, optimización, arquitecturas convolucionales, secuenciales y buenas prácticas para proyectos de deep learning.",
            contenidoExtendido: `
              <h3>Lo que cubrió el programa</h3>
              <p>Cinco cursos encadenados, de fundamentos de redes neuronales hasta
              arquitecturas más avanzadas, con proyectos prácticos en cada etapa.</p>
              <ul>
                <li>Fundamentos de redes neuronales y retropropagación</li>
                <li>Mejora de redes: regularización, optimización, tuning de hiperparámetros</li>
                <li>Estructuración de proyectos de machine learning</li>
                <li>Redes neuronales convolucionales (visión por computadora)</li>
                <li>Modelos secuenciales (RNN, LSTM, Transformers)</li>
              </ul>
              <h3>Un ejemplo del tipo de ejercicios</h3>
              <p>Implementación de una capa densa desde cero, sin frameworks, para
              entender el forward y backward pass antes de usar librerías de alto nivel:</p>
              <pre class="code-block"><code data-lenguaje="python">import numpy as np

def forward(X, W, b):
    Z = X @ W + b
    A = np.maximum(0, Z)  # ReLU
    return A, Z

def backward(dA, Z, X, W):
    dZ = dA * (Z > 0)
    dW = X.T @ dZ
    db = dZ.sum(axis=0, keepdims=True)
    dX = dZ @ W.T
    return dX, dW, db</code></pre>
            `,
            tablas: [
              {
                encabezados: ["Institución", "Fecha", "Duración"],
                filas: [["DeepLearning.AI (Coursera)", "2024", "16 semanas"]],
              },
            ],
            enlaces: [{ texto: "Ver certificado en Coursera", url: "#" }],
            notebooks: [{ titulo: "Notebooks del curso", url: "#" }],
          },
          {
            id: "sql-avanzado",
            titulo: "SQL Avanzado para Analítica",
            descripcion:
              "Curso enfocado en funciones de ventana, CTEs recursivos, optimización de consultas y diseño de vistas materializadas para analítica a gran escala.",
            tablas: [
              {
                encabezados: ["Institución", "Fecha", "Duración"],
                filas: [["DataCamp", "2023", "20 horas"]],
              },
            ],
          },
        ],
      },
    ],
  },
];

/* ------------------------------------------------------------
 * 4. HOBBIES — sección propia. Misma idea: Bloque > Materia >
 *    Tema, y cada tema puede traer su propia galería de fotos
 *    usando el campo `imagenes` (igual que en Conocimientos).
 * ---------------------------------------------------------- */
const HOBBIES = [
  {
    id: "ciclismo",
    nombre: "Ciclismo",
    icono: "bike",
    materias: [
      {
        id: "rutas",
        nombre: "Rutas y salidas",
        temas: [
          {
            id: "ruta-sierra",
            titulo: "Ruta de montaña — Sierra",
            descripcion:
              "Salida de ruta de montaña con ascenso técnico y buen paisaje; una de mis rutas favoritas de fin de semana.",
            tablas: [
              {
                encabezados: ["Distancia", "Desnivel", "Tipo"],
                filas: [["42 km", "+950 m", "Gravel / MTB"]],
              },
            ],
            imagenes: [
              "assets/img/placeholder-ciclismo-1.svg",
              "assets/img/placeholder-ciclismo-2.svg",
            ],
          },
          {
            id: "ruta-urbana",
            titulo: "Rodadas urbanas",
            descripcion:
              "Salidas más relajadas por la ciudad, ideales entre semana para mantener el ritmo sin sacrificar mucho tiempo.",
            imagenes: ["assets/img/placeholder-ciclismo-3.svg"],
          },
        ],
      },
    ],
  },
  {
    id: "fotografia",
    nombre: "Fotografía",
    icono: "camera",
    materias: [
      {
        id: "series",
        nombre: "Series y proyectos personales",
        temas: [
          {
            id: "paisaje",
            titulo: "Paisaje y naturaleza",
            descripcion:
              "Fotografía de paisaje, casi siempre tomada durante las mismas rutas en bici o en viajes de fin de semana.",
            tablas: [
              { encabezados: ["Equipo"], filas: [["Cámara y lentes que uses habitualmente"]] },
            ],
            imagenes: [
              "assets/img/placeholder-foto-1.svg",
              "assets/img/placeholder-foto-2.svg",
              "assets/img/placeholder-foto-3.svg",
            ],
          },
          {
            id: "calle",
            titulo: "Fotografía de calle",
            descripcion:
              "Retratos y escenas cotidianas capturadas mientras exploro nuevas ciudades o barrios.",
            imagenes: ["assets/img/placeholder-foto-4.svg"],
          },
        ],
      },
    ],
  },
];

/* ------------------------------------------------------------
 * 5. PROYECTOS — tarjetas independientes de portafolio
 * ---------------------------------------------------------- */
const PROYECTOS = [
  {
    id: "proyecto-1",
    nombre: "Dashboard de Indicadores Financieros",
    descripcion:
      "Tablero interactivo para el seguimiento de KPIs financieros con actualización automática desde una base PostgreSQL.",
    imagen: "assets/img/placeholder-project-1.svg",
    tecnologias: ["Python", "PostgreSQL", "Power BI"],
    github: "https://github.com/tu-usuario/proyecto-1",
    demo: "#",
    fecha: "2025",
  },
  {
    id: "proyecto-2",
    nombre: "Pipeline de Ingesta de Datos",
    descripcion:
      "Automatización de la extracción, transformación y carga de datos provenientes de múltiples APIs hacia un data warehouse.",
    imagen: "assets/img/placeholder-project-2.svg",
    tecnologias: ["Python", "Docker", "Airflow"],
    github: "https://github.com/tu-usuario/proyecto-2",
    demo: "",
    fecha: "2024",
  },
];

/* ------------------------------------------------------------
 * Exposición global (sin usar módulos ES para máxima
 * compatibilidad al abrir el archivo directamente o servirlo
 * desde GitHub Pages).
 *
 * OJO: en este punto CONOCIMIENTOS todavía está vacío. No hay
 * problema: aquí solo guardamos la REFERENCIA al arreglo, y los
 * archivos de tema (cargados después vía manifest.js) le van a
 * hacer push a ese mismo arreglo a través de registrarTema. Para
 * cuando app.js arranca (al final de todos los <script>), ya
 * está lleno.
 * ---------------------------------------------------------- */
window.PORTFOLIO_DATA = {
  PERFIL,
  CONOCIMIENTOS,
  CURSOS,
  HOBBIES,
  PROYECTOS,
};
