registrarTema(
  {
    id: "arquitectura-datos",
    nombre: "Arquitectura de Datos",
    icono: "database"
  },
  {
    id: "bases-de-datos",
    nombre: "Bases de Datos"
  },
  {
    id: "modelado-entidad-relacion",
    titulo: "Modelado y diseño de bases de datos (diagrama entidad-relación)",
    orden: 30,
    descripcion: "Antes de crear tablas hay que diseñarlas. El modelo entidad-relación (E/R) permite representar de forma gráfica qué datos maneja un sistema y cómo se relacionan, para luego traducirlos a tablas del modelo relacional.",
    secciones: [
      {
        subtitulo: "1. Del problema a la base de datos: las tres etapas del diseño",
        descripcion: "El diseño de una base de datos suele avanzar por tres niveles, cada uno más cercano a la implementación. El diagrama E/R pertenece al primer nivel.",
        tablas: [
          {
            encabezados: ["Etapa", "Qué se define", "Producto"],
            filas: [
              ["Conceptual", "Entidades, atributos y relaciones del negocio, sin pensar en ningún motor en particular.", "Diagrama entidad-relación"],
              ["Lógica", "Tablas, columnas, llaves primarias y foráneas, normalización.", "Esquema relacional"],
              ["Física", "Tipos de datos exactos, índices, particiones, almacenamiento para un motor concreto.", "Script DDL y configuración del motor"]
            ]
          }
        ]
      },
      {
        subtitulo: "2. Modelo entidad-relación: componentes del diagrama",
        descripcion: "Propuesto por Peter Chen en 1976, el modelo E/R describe la realidad con tres elementos básicos: entidades, atributos y relaciones.",
        tablas: [
          {
            encabezados: ["Componente", "Qué representa", "Ejemplo", "Notación de Chen"],
            filas: [
              ["Entidad", "Objeto o concepto del mundo real del que se guardan datos.", "Cliente, Pedido, Producto", "Rectángulo"],
              ["Atributo", "Propiedad que describe a una entidad o relación.", "nombre, correo, fecha", "Óvalo"],
              ["Relación", "Asociación entre dos o más entidades; suele nombrarse con un verbo.", "Cliente realiza Pedido", "Rombo"],
              ["Llave", "Atributo (o conjunto) que identifica de forma única cada ocurrencia de la entidad.", "id_cliente", "Atributo subrayado"],
              ["Cardinalidad", "Cuántas ocurrencias de una entidad se asocian con la otra.", "1:1, 1:N, N:M", "Números junto a las líneas"]
            ]
          }
        ],
        codigo: [
          {
            lenguaje: "text",
            contenido: `Notación de pata de gallo (crow's foot), la más común en herramientas modernas:

 CLIENTE ||------o{ PEDIDO
   un cliente        puede tener cero o muchos pedidos
   y solo uno        cada pedido pertenece a un solo cliente

 Símbolos en cada extremo:
   ||   uno y solo uno
   o|   cero o uno
   |{   uno o muchos
   o{   cero o muchos`
          }
        ],
        contenidoExtendido: "<p><strong>Notaciones:</strong> existen varias (Chen, pata de gallo, UML). Conceptualmente son equivalentes; elige una y úsala de forma consistente en todos tus diagramas.</p>"
      },
      {
        subtitulo: "3. Tipos de entidades, atributos, relaciones y llaves",
        descripcion: "Cada componente tiene variantes que cambian la forma en que se diseña y después se traduce a tablas.",
        tablas: [
          {
            encabezados: ["Elemento", "Tipo", "Descripción"],
            filas: [
              ["Entidad", "Fuerte", "Existe por sí misma y tiene llave propia (Cliente)."],
              ["Entidad", "Débil", "Depende de otra entidad para identificarse; su llave incluye la de la entidad dueña (Línea de pedido depende de Pedido)."],
              ["Atributo", "Simple / compuesto", "Simple no se divide (edad); compuesto sí (dirección = calle + ciudad + código postal)."],
              ["Atributo", "Monovaluado / multivaluado", "Monovaluado tiene un solo valor; multivaluado puede tener varios (teléfonos de un cliente)."],
              ["Atributo", "Derivado", "Se calcula a partir de otro (edad a partir de fecha_nacimiento); normalmente no se almacena."],
              ["Relación", "Unaria (recursiva)", "Una entidad con ella misma (Empleado supervisa a Empleado)."],
              ["Relación", "Binaria", "Entre dos entidades; es la más común."],
              ["Relación", "Ternaria", "Entre tres entidades (Médico, Paciente, Medicamento)."],
              ["Cardinalidad", "1:1, 1:N, N:M", "Uno a uno (Persona–Pasaporte), uno a muchos (Cliente–Pedido), muchos a muchos (Estudiante–Curso)."],
              ["Participación", "Total / parcial", "Total: toda ocurrencia debe participar en la relación. Parcial: puede no participar."],
              ["Llave", "Candidata, primaria, compuesta, foránea", "Mismos conceptos del modelo relacional, aplicados desde el diseño."]
            ]
          }
        ],
        contenidoExtendido: "<p><strong>Regla útil:</strong> una relación N:M nunca se guarda directamente en tablas relacionales; se resuelve con una tabla intermedia (por ejemplo, <em>Inscripción</em> entre Estudiante y Curso), que muchas veces termina siendo una entidad con atributos propios (fecha, calificación).</p>"
      },
      {
        subtitulo: "4. EER: el modelo entidad-relación extendido",
        descripcion: "El modelo E/R extendido (EER) añade conceptos de orientación a objetos para representar situaciones donde unas entidades son casos particulares de otras. Las ideas principales son la generalización y especialización, la herencia de atributos y la agregación.",
        tablas: [
          {
            encabezados: ["Concepto", "Descripción", "Ejemplo"],
            filas: [
              ["Supertipo / subtipo", "El supertipo agrupa atributos comunes; los subtipos agregan los propios.", "Persona (supertipo) → Estudiante, Profesor (subtipos)"],
              ["Especialización", "Proceso descendente: de una entidad general se derivan subtipos.", "De Empleado a Gerente y Técnico"],
              ["Generalización", "Proceso ascendente: se agrupan entidades parecidas en un supertipo.", "Coche y Camión se generalizan en Vehículo"],
              ["Herencia", "Los subtipos heredan atributos y relaciones del supertipo.", "Estudiante hereda nombre y correo de Persona"],
              ["Restricción disjunta / solapada", "Disjunta: una instancia pertenece a un solo subtipo. Solapada: puede pertenecer a varios.", "Una persona puede ser Estudiante y Profesor a la vez (solapada)"],
              ["Restricción total / parcial", "Total: toda instancia del supertipo debe estar en algún subtipo. Parcial: puede no estarlo.", "Todo Empleado debe ser Gerente o Técnico (total)"],
              ["Agregación", "Una relación se trata como una entidad para poder relacionarla con otra.", "La relación Proyecto–Empleado se relaciona con Evaluación"]
            ]
          }
        ]
      },
      {
        subtitulo: "5. Mapeo del modelo E/R al modelo relacional",
        descripcion: "Una vez terminado el diagrama, se traduce a tablas siguiendo reglas casi mecánicas. Es el paso que une el diseño conceptual con el lógico.",
        tablas: [
          {
            encabezados: ["Elemento del diagrama", "Cómo se convierte en tablas"],
            filas: [
              ["Entidad fuerte", "Una tabla; sus atributos son columnas y su llave es la PK."],
              ["Atributo compuesto", "Se guarda como columnas separadas de sus componentes (calle, ciudad, cp)."],
              ["Atributo multivaluado", "Una tabla aparte con FK a la entidad (cliente_telefonos)."],
              ["Atributo derivado", "Normalmente no se guarda; se calcula en la consulta o con una vista."],
              ["Entidad débil", "Tabla con PK compuesta: la PK de la entidad dueña + su identificador parcial."],
              ["Relación 1:1", "La FK va en cualquiera de las dos tablas (con UNIQUE); en algunos casos se fusionan en una."],
              ["Relación 1:N", "La FK va en la tabla del lado N."],
              ["Relación N:M", "Una tabla intermedia con las PK de ambas entidades como llave compuesta (y los atributos de la relación)."],
              ["Relación ternaria", "Una tabla con las FK de las tres entidades."],
              ["Jerarquía EER", "Tres estrategias: una tabla para toda la jerarquía, una tabla por cada subtipo, o una tabla por cada tipo (supertipo + subtipos)."]
            ]
          }
        ],
        codigo: [
          {
            lenguaje: "sql",
            contenido: `-- Entidades
CREATE TABLE estudiantes (
  id_estudiante INT PRIMARY KEY,
  nombre        VARCHAR(100) NOT NULL
);

CREATE TABLE cursos (
  id_curso INT PRIMARY KEY,
  titulo   VARCHAR(100) NOT NULL
);

-- Relación N:M "se inscribe" → tabla intermedia con atributos propios
CREATE TABLE inscripciones (
  id_estudiante INT,
  id_curso      INT,
  fecha         DATE NOT NULL,
  calificacion  DECIMAL(4, 1),
  PRIMARY KEY (id_estudiante, id_curso),
  FOREIGN KEY (id_estudiante) REFERENCES estudiantes (id_estudiante),
  FOREIGN KEY (id_curso)      REFERENCES cursos (id_curso)
);`
          }
        ]
      },
      {
        subtitulo: "6. Herramientas CASE y su función",
        descripcion: "CASE significa Computer-Aided Software Engineering (ingeniería de software asistida por computadora). En bases de datos son programas que permiten dibujar los diagramas y mantenerlos sincronizados con la base real, lo que ahorra tiempo y evita errores al traducir el diseño a código.",
        tablas: [
          {
            encabezados: ["Función", "Descripción"],
            filas: [
              ["Diagramación", "Dibujar entidades, relaciones y llaves con la notación elegida."],
              ["Ingeniería directa (forward)", "Generar automáticamente el script DDL a partir del diagrama."],
              ["Ingeniería inversa (reverse)", "Leer una base de datos existente y generar su diagrama."],
              ["Validación", "Detectar inconsistencias: llaves faltantes, nombres duplicados, relaciones sin resolver."],
              ["Documentación", "Exportar el diccionario de datos y los diagramas para compartirlos."],
              ["Trabajo en equipo y versionado", "Compartir el modelo y registrar cambios en el tiempo."]
            ]
          },
          {
            encabezados: ["Herramienta", "Comentario"],
            filas: [
              ["MySQL Workbench", "Modelado y administración para MySQL; incluye ingeniería directa e inversa."],
              ["pgModeler", "Modelador enfocado en PostgreSQL."],
              ["Oracle SQL Developer Data Modeler", "Gratuita; modelado conceptual, lógico y físico."],
              ["dbdiagram.io", "Se escribe el esquema en texto y genera el diagrama; práctica para documentar."],
              ["draw.io / diagrams.net", "Diagramas generales y gratuitos, sin generación de DDL."],
              ["DBeaver", "Cliente SQL que también muestra diagramas E/R de una base existente."],
              ["ERwin, ER/Studio", "Herramientas profesionales de pago para modelado empresarial."]
            ]
          }
        ]
      },
      {
        subtitulo: "7. El diccionario de datos",
        descripcion: "El diccionario de datos es el repositorio de metadatos, es decir, de los datos que describen a los datos: qué tablas y columnas existen, de qué tipo son, qué significan y qué reglas cumplen. Se usa en dos sentidos: como documento que se elabora durante el diseño, y como catálogo del sistema que el propio SGBD mantiene y que se puede consultar con SQL (regla 4 de Codd).",
        tablas: [
          {
            encabezados: ["Tabla", "Columna", "Tipo", "¿Nulo?", "Llave", "Descripción"],
            filas: [
              ["clientes", "id_cliente", "INT", "No", "PK", "Identificador único del cliente"],
              ["clientes", "correo", "VARCHAR(120)", "No", "Única", "Correo electrónico de contacto"],
              ["pedidos", "id_cliente", "INT", "No", "FK → clientes", "Cliente que realizó el pedido"],
              ["pedidos", "total", "DECIMAL(10,2)", "No", "—", "Monto total en pesos mexicanos, mayor o igual a 0"]
            ]
          }
        ],
        codigo: [
          {
            lenguaje: "sql",
            contenido: `-- El catálogo del sistema también es un diccionario de datos
SELECT table_name, column_name, data_type, is_nullable
FROM information_schema.columns
WHERE table_schema = 'public'      -- en MySQL: el nombre de tu base de datos
ORDER BY table_name, ordinal_position;`
          }
        ],
        contenidoExtendido: "<p><strong>Buena práctica:</strong> documenta también las reglas de negocio y la fuente de cada dato. Un diccionario actualizado es clave en proyectos de datos donde varias personas usan las mismas tablas.</p>"
      }
    ]
  }
);