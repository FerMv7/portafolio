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
    id: "tipos-de-datos",
    titulo: "Tipos de datos",
    orden: 10,
    descripcion: "Elegir bien el tipo de dato es la base de todo, pues ayuda a definir integridad, espacio en disco (rom) y la velocidad de los cálculos cuando se ejecuta una consulta (ram).",
    secciones: [
      {
        subtitulo: "¿Por qué importa el tipo de dato?",
        descripcion: "Cada columna le dice al motor qué clase de valor guardará. Con eso el motor valida lo que entra (integridad), reserva solo el espacio necesario (almacenamiento) y sabe cómo comparar, ordenar e indexar (rendimiento). Un tipo mal elegido se paga después: consultas lentas, índices enormes, resultados incorrectos o migraciones dolorosas.",
        tablas: [
          {
            encabezados: ["Criterio", "Qué cambia con el tipo"],
            filas: [
              ["Integridad", "Rechaza valores inválidos (ej. '31-feb' en una columna DATE)."],
              ["Almacenamiento (disco)", "Un INT ocupa 4 bytes; un BIGINT, 8. En millones de filas se nota."],
              ["Rendimiento (RAM/CPU)", "Comparar números o fechas es más rápido que comparar texto, y los índices pesan menos."],
              ["Operaciones", "Solo con tipos de fecha puedes sumar días o extraer el mes de forma confiable."]
            ]
          }
        ]
      },
      {
        subtitulo: "Números enteros",
        descripcion: "Para conteos e identificadores, el numero 1 por ejemplo en el int ocupa igual 4 bytes igual que el 2,147 millones, parece que no es tan importante pero en volumenes grandes de datos se hace significativo.",
        tablas: [
          {
            encabezados: ["Tipo", "Tamaño", "Rango aprox. (con signo)", "Uso típico"],
            filas: [
              ["TINYINT", "1 byte", "-128 a 127 (en SQL Server: 0 a 255)", "Banderas, estatus, edad"],
              ["SMALLINT", "2 bytes", "-32,768 a 32,767", "Año, cantidades pequeñas"],
              ["INT / INTEGER", "4 bytes", "±2,147 millones", "IDs, contadores"],
              ["BIGINT", "8 bytes", "±9.2 × 10^18", "Tablas con miles de millones de filas, timestamps numéricos"]
            ]
          }
        ]
      },
      {
        subtitulo: "Números decimales: exactos vs aproximados",
        descripcion: "DECIMAL/NUMERIC guarda el valor exacto con precisión y escala definidas: DECIMAL(10,2) admite 10 dígitos en total, 2 de ellos decimales. FLOAT/DOUBLE son aproximados (representación binaria) y son más rápidos, pero acumulan error de redondeo. Regla práctica: dinero y datos contables siempre en DECIMAL; mediciones científicas o estadísticas, FLOAT/DOUBLE.",
        codigo: [
          {
            lenguaje: "sql",
            contenido: `-- Dinero: exacto
precio DECIMAL(10, 2)      -- 12345678.90

-- Medición científica: aproximado
temperatura DOUBLE         -- 36.6000000000000014...

-- El problema clásico de los flotantes (en Python/JS también ocurre):
-- 0.1 + 0.2 = 0.30000000000000004`
          }
        ]
      },
      {
        subtitulo: "Texto: CHAR, VARCHAR y TEXT",
        descripcion: "CHAR(n) tiene longitud fija y rellena con espacios: ideal para valores siempre del mismo tamaño (código de país 'MX', RFC de persona moral). VARCHAR(n) tiene longitud variable hasta n caracteres y solo ocupa lo que se escribe (más 1–2 bytes para guardar la longitud). TEXT sirve para contenido largo e impredecible (comentarios, descripciones) y suele tener más restricciones para indexarse.",
        tablas: [
          {
            encabezados: ["Tipo", "Longitud", "Cuándo usarlo", "Ejemplo"],
            filas: [
              ["CHAR(n)", "Fija", "Siempre mide lo mismo", "CHAR(2) → 'MX'"],
              ["VARCHAR(n)", "Variable, máx. n", "Nombres, correos, ciudades", "VARCHAR(100) → 'Ana López'"],
              ["TEXT", "Muy larga", "Textos largos sin tope claro", "Reseñas, notas, artículos"]
            ]
          }
        ],
        contenidoExtendido: "<p><strong>Poner CHAR(5) por ejemplo si pones la palabra 'HOLA' igual pesa lo mismo que si fuera 'HOLAP' en cambio varchar(5) y poner 'hola' ya peso menos que el char</p>"
      },
      {
        subtitulo: "Fechas y horas",
        descripcion: "Guardar fechas como tipo de fecha (y no como texto) permite validarlas, ordenarlas correctamente y hacer aritmética con ellas. Los nombres exactos varían entre motores, pero la idea es la misma.",
        tablas: [
          {
            encabezados: ["Tipo", "Guarda", "Formato", "Notas"],
            filas: [
              ["DATE", "Solo fecha", "2026-12-12", "Cumpleaños, fecha de factura"],
              ["TIME", "Solo hora", "14:30:00", "Horarios de apertura"],
              ["DATETIME", "Fecha + hora", "2026-12-12 14:30:00", "No guarda zona horaria (MySQL / SQL Server)"],
              ["TIMESTAMP", "Fecha + hora", "2026-12-12 14:30:00", "En MySQL se convierte a UTC y llega hasta 2038; en PostgreSQL, TIMESTAMPTZ conserva la zona horaria"]
            ]
          }
        ],
        contenidoExtendido: "<p><strong>Tip:</strong> si tu sistema tiene usuarios en varias zonas horarias, guarda los eventos en UTC y convierte a la zona local solo al mostrarlos.</p>"
      },
      {
        subtitulo: "Booleanos, binarios y otros tipos",
        descripcion: "Además de los básicos, los motores modernos ofrecen tipos especializados que evitan reinventar la rueda.",
        tablas: [
          {
            encabezados: ["Tipo", "Para qué sirve", "Nota por motor"],
            filas: [
              ["BOOLEAN", "Verdadero / falso", "En MySQL es un alias de TINYINT(1); en SQL Server se usa BIT"],
              ["JSON / JSONB", "Datos semiestructurados", "JSONB (PostgreSQL) permite indexar campos internos"],
              ["UUID", "Identificadores únicos globales", "Útil al unir datos de varios sistemas; ocupa 16 bytes"],
              ["BLOB / BYTEA", "Archivos binarios", "Normalmente es mejor guardar la ruta y dejar el archivo en almacenamiento externo"],
              ["ENUM", "Lista cerrada de valores", "Práctico, pero cambiar la lista requiere alterar la tabla"]
            ]
          }
        ]
      },
      {
        subtitulo: "Errores comunes al elegir tipos",
        descripcion: "Estos son los clásicos que conviene evitar desde el diseño:",
        tablas: [
          {
            encabezados: ["Error", "Por qué es problema", "Mejor opción"],
            filas: [
              ["Fechas en VARCHAR", "Ordena como texto y acepta basura ('ayer')", "DATE o DATETIME"],
              ["Dinero en FLOAT", "Errores de redondeo", "DECIMAL(p, s)"],
              ["Teléfono o código postal en INT", "Se pierden los ceros a la izquierda y no se opera con ellos", "VARCHAR o CHAR"],
              ["BIGINT 'por si acaso'", "Duplica el espacio y el tamaño de los índices", "INT si el rango alcanza"],
              ["VARCHAR(255) en todo", "Pierde validación y claridad", "Longitud acorde al dato real"]
            ]
          }
        ]
      },
      {
        subtitulo: "Ejemplo: una tabla bien tipada",
        descripcion: "Todo junto en una tabla de clientes y pedidos. Fíjate cómo cada columna usa el tipo más ajustado a su propósito.",
        codigo: [
          {
            lenguaje: "sql",
            contenido: `CREATE TABLE pedidos (
  id_pedido      INT            NOT NULL AUTO_INCREMENT PRIMARY KEY,
  id_cliente     INT            NOT NULL,
  codigo_pais    CHAR(2)        NOT NULL,          -- 'MX', 'US'
  correo         VARCHAR(120)   NOT NULL,
  notas          TEXT,                              -- opcional y largo
  subtotal       DECIMAL(10, 2) NOT NULL,           -- dinero exacto
  pagado         BOOLEAN        NOT NULL DEFAULT FALSE,
  fecha_pedido   DATE           NOT NULL,
  creado_en      DATETIME       NOT NULL DEFAULT CURRENT_TIMESTAMP
);`
          }
        ]
      }
    ]
  }
);