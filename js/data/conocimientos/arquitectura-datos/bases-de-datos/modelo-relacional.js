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
    id: "modelo-relacional",
    titulo: "Modelo relacional",
    orden: 20,
    descripcion: "El modelo relacional organiza los datos en tablas (relaciones) conectadas mediante llaves. Es la base teórica de SQL y de motores como PostgreSQL, MySQL y SQL Server. Aquí se repasan sus elementos, llaves, reglas de integridad, normalización, índices y álgebra relacional.",
    secciones: [
      {
        subtitulo: "1. Elementos del modelo relacional",
        descripcion: "El modelo propuesto por Edgar F. Codd (1970) representa todo con relaciones. Cada elemento tiene un nombre formal (teoría) y uno cotidiano (SQL). Los dos últimos conceptos, cardinalidad y grado, sirven para medir una relación.",
        tablas: [
          {
            encabezados: ["Término formal", "Término en SQL", "Definición"],
            filas: [
              ["Relación", "Tabla", "Conjunto de tuplas con la misma estructura. Tiene nombre único dentro de la base."],
              ["Tupla", "Renglón / fila / registro", "Una ocurrencia de la relación: un conjunto de valores, uno por atributo."],
              ["Atributo", "Columna / campo", "Propiedad con nombre que describe a la entidad (nombre, edad, correo)."],
              ["Dominio", "Tipo de dato + restricciones", "Conjunto de valores válidos para un atributo. Por ejemplo, edad: enteros entre 0 y 120."],
              ["Cardinalidad", "Número de filas", "Cantidad de tuplas que tiene la relación en un momento dado. Cambia con inserciones y borrados."],
              ["Grado", "Número de columnas", "Cantidad de atributos de la relación. Solo cambia si se altera la estructura."]
            ]
          }
        ],
        codigo: [
          {
            lenguaje: "text",
            contenido: `clientes  (relación / tabla)
+------------+-------------+------+---------------------+
| id_cliente | nombre      | edad | correo              |   ← atributos (grado = 4)
+------------+-------------+------+---------------------+
| 1          | Ana López   | 25   | ana@correo.com      |   ← tupla
| 2          | Luis Pérez  | 31   | luis@correo.com     |   ← tupla
| 3          | Marta Ruiz  | 28   | marta@correo.com    |   ← tupla
+------------+-------------+------+---------------------+
Cardinalidad = 3   |   Grado = 4   |   Dominio de edad = enteros de 0 a 120`
          }
        ],
        contenidoExtendido: "<p><strong>Dos matices importantes:</strong> en la teoría una relación es un <em>conjunto</em>, así que no tiene tuplas repetidas ni un orden fijo de filas. Una tabla SQL sí podría repetir filas si no defines una llave primaria. Además, la palabra <em>cardinalidad</em> también se usa en el modelado entidad-relación (1:1, 1:N, N:M) para describir cuántas instancias de una entidad se asocian con otra; no confundir con el conteo de filas.</p>"
      },
      {
        subtitulo: "2. Tipos de llaves",
        descripcion: "Las llaves identifican tuplas y relacionan tablas. Conviene entenderlas antes de ver integridad y normalización, porque ambas dependen de ellas.",
        tablas: [
          {
            encabezados: ["Llave", "Qué es", "Ejemplo"],
            filas: [
              ["Superllave", "Cualquier conjunto de atributos que identifica de forma única una tupla (puede traer atributos de sobra).", "{id_cliente, nombre}"],
              ["Llave candidata", "Superllave mínima: no se le puede quitar ningún atributo sin perder la unicidad. Una tabla puede tener varias.", "id_cliente, correo"],
              ["Llave primaria (PK)", "La candidata elegida como identificador principal. Única y nunca nula.", "id_cliente"],
              ["Llave alterna", "Las candidatas que no se eligieron como primaria. Suelen declararse UNIQUE.", "correo"],
              ["Llave compuesta", "Llave formada por dos o más atributos.", "(id_pedido, id_producto)"],
              ["Llave foránea (FK)", "Atributo que referencia la llave primaria (o candidata) de otra tabla; crea la relación.", "pedidos.id_cliente → clientes.id_cliente"],
              ["Llave natural", "Dato del mundo real que identifica a la entidad.", "CURP, RFC, ISBN"],
              ["Llave sustituta (surrogate)", "Identificador artificial sin significado de negocio, normalmente autoincremental o UUID.", "id_cliente INT AUTO_INCREMENT"]
            ]
          }
        ],
        contenidoExtendido: "<p><strong>Natural vs sustituta:</strong> las llaves naturales pueden cambiar o repetirse por errores (un RFC mal capturado), por eso en la práctica se suele usar una llave sustituta como PK y dejar el dato natural como UNIQUE.</p>"
      },
      {
        subtitulo: "3. Reglas de integridad",
        descripcion: "Son las reglas que el propio modelo exige para que los datos sean válidos. Se declaran en la base de datos, no en la aplicación.",
        tablas: [
          {
            encabezados: ["Regla", "Qué exige", "Mecanismo SQL"],
            filas: [
              ["Integridad de la entidad", "La llave primaria no puede ser nula ni repetirse. Así cada tupla es identificable.", "PRIMARY KEY"],
              ["Integridad referencial", "Todo valor de una llave foránea debe existir como llave primaria en la tabla referenciada (o ser NULL si se permite). Evita registros huérfanos.", "FOREIGN KEY ... REFERENCES"],
              ["Integridad de dominio", "Cada valor debe pertenecer al dominio de su columna.", "Tipo de dato, CHECK, NOT NULL, DEFAULT"]
            ]
          }
        ],
        codigo: [
          {
            lenguaje: "sql",
            contenido: `CREATE TABLE pedidos (
  id_pedido  INT PRIMARY KEY,                       -- integridad de la entidad
  id_cliente INT,
  total      DECIMAL(10, 2) CHECK (total >= 0),     -- integridad de dominio
  FOREIGN KEY (id_cliente)
    REFERENCES clientes (id_cliente)                -- integridad referencial
    ON DELETE RESTRICT                              -- no borrar un cliente con pedidos
    ON UPDATE CASCADE                               -- propagar cambios de la llave
);`
          }
        ]
      },
      {
        subtitulo: "3.1 Manejo de valores nulos",
        descripcion: "NULL no es cero ni cadena vacía: significa dato desconocido, no aplicable o ausente. Esto introduce una lógica de tres valores (verdadero, falso y desconocido), y trae consecuencias prácticas: cualquier comparación normal con NULL da desconocido, por lo que hay que usar IS NULL / IS NOT NULL. Las funciones de agregación como SUM, AVG o COUNT(columna) ignoran los NULL, mientras que COUNT(*) cuenta todas las filas.",
        codigo: [
          {
            lenguaje: "sql",
            contenido: `SELECT * FROM clientes WHERE telefono = NULL;    -- ❌ nunca devuelve filas
SELECT * FROM clientes WHERE telefono IS NULL;   -- ✅ correcto

SELECT COALESCE(telefono, 'Sin teléfono') FROM clientes;  -- sustituir NULL por un valor`
          }
        ]
      },
      {
        subtitulo: "4. Normalización: idea general y primera forma normal",
        descripcion: "La normalización es el proceso de organizar las tablas para reducir redundancia y evitar anomalías de inserción, actualización y borrado. Se hace por etapas llamadas formas normales; cada una incluye a la anterior. La primera forma normal (1FN) exige que cada celda tenga un único valor atómico, que no existan grupos repetidos de columnas y que cada fila sea identificable por una llave.",
        codigo: [
          {
            lenguaje: "text",
            contenido: `-- ❌ Viola 1FN: varios valores en una sola celda
id_pedido | cliente | productos
101       | Ana     | Laptop, Mouse, Teclado

-- ✅ En 1FN: un valor por celda, una fila por producto
id_pedido | cliente | producto
101       | Ana     | Laptop
101       | Ana     | Mouse
101       | Ana     | Teclado
-- (la llave sería compuesta: id_pedido + producto)`
          }
        ]
      },
      {
        subtitulo: "5. Segunda y tercera forma normal",
        descripcion: "Estas dos formas atacan las dependencias funcionales: cuando el valor de un atributo determina el de otro. La 2FN exige estar en 1FN y que todo atributo no llave dependa de la llave completa, no solo de una parte (relevante con llaves compuestas). La 3FN exige estar en 2FN y que ningún atributo no llave dependa de otro atributo no llave (dependencia transitiva).",
        tablas: [
          {
            encabezados: ["Forma", "Condición", "Problema que elimina"],
            filas: [
              ["1FN", "Valores atómicos, sin grupos repetidos, filas identificables", "Celdas con listas, columnas tipo producto1, producto2..."],
              ["2FN", "1FN + sin dependencias parciales de la llave compuesta", "Datos del producto repetidos en cada línea de pedido"],
              ["3FN", "2FN + sin dependencias transitivas", "Datos del departamento repetidos en cada empleado"]
            ]
          }
        ],
        codigo: [
          {
            lenguaje: "text",
            contenido: `-- ❌ Viola 2FN: nombre_producto depende solo de id_producto (parte de la llave)
detalle_pedido (id_pedido, id_producto, nombre_producto, cantidad)
                 └──── llave compuesta ────┘

-- ✅ Solución: separar
productos       (id_producto, nombre_producto)
detalle_pedido  (id_pedido, id_producto, cantidad)

-- ❌ Viola 3FN: nombre_depto depende de id_depto, y id_depto depende de id_empleado
empleados (id_empleado, nombre, id_depto, nombre_depto)

-- ✅ Solución: separar
departamentos (id_depto, nombre_depto)
empleados     (id_empleado, nombre, id_depto)`
          }
        ],
        contenidoExtendido: "<p><strong>Regla mnemotécnica:</strong> cada atributo debe depender de <em>la llave, toda la llave y nada más que la llave</em>.</p>"
      },
      {
        subtitulo: "6. Otras formas normales y desnormalización",
        descripcion: "Existen formas más estrictas que se usan en casos específicos. La forma normal de Boyce-Codd (BCNF) es una 3FN más rigurosa: todo determinante (lo que determina a otros atributos) debe ser una llave candidata. La 4FN elimina las dependencias multivaluadas y la 5FN las dependencias de unión. En la práctica, casi todos los sistemas transaccionales (OLTP) se quedan en 3FN o BCNF.",
        tablas: [
          {
            encabezados: ["Forma", "Idea"],
            filas: [
              ["BCNF", "Todo determinante es llave candidata."],
              ["4FN", "No hay dependencias multivaluadas independientes en la misma tabla."],
              ["5FN", "La tabla no se puede reconstruir por joins a partir de proyecciones más pequeñas sin pérdida."]
            ]
          }
        ],
        contenidoExtendido: "<p><strong>Ojo en analítica:</strong> en bodegas de datos y modelos dimensionales (estrella, copo de nieve) se <em>desnormaliza</em> a propósito para acelerar consultas y simplificar el análisis, aceptando algo de redundancia. Normalizar no es siempre lo mejor: depende de si el sistema prioriza escrituras (OLTP) o lecturas analíticas (OLAP).</p>"
      },
      {
        subtitulo: "7. Índices",
        descripcion: "Un índice es una estructura auxiliar, como el índice de un libro, que permite encontrar filas sin recorrer toda la tabla. La mayoría de los motores usan árboles B (B-tree) por defecto, y también existen índices hash, bitmap y de texto completo. Aceleran las lecturas (WHERE, JOIN, ORDER BY), pero ocupan espacio y hacen más lentas las escrituras porque deben actualizarse en cada INSERT, UPDATE o DELETE.",
        tablas: [
          {
            encabezados: ["Tipo / concepto", "Descripción"],
            filas: [
              ["Índice agrupado (clustered)", "Define el orden físico de las filas; solo uno por tabla. En SQL Server y en InnoDB (MySQL) la PK lo es por defecto."],
              ["Índice no agrupado", "Estructura separada con punteros a las filas; puede haber varios."],
              ["Índice único", "Además de acelerar, impide valores repetidos."],
              ["Índice compuesto", "Sobre varias columnas; el orden de las columnas importa."],
              ["Selectividad", "Qué tan distintos son los valores de una columna; los índices rinden más con alta selectividad."]
            ]
          }
        ],
        codigo: [
          {
            lenguaje: "sql",
            contenido: `CREATE INDEX idx_pedidos_cliente ON pedidos (id_cliente);
CREATE UNIQUE INDEX idx_clientes_correo ON clientes (correo);

-- Ver si el motor usa el índice
EXPLAIN SELECT * FROM pedidos WHERE id_cliente = 1;`
          }
        ],
        contenidoExtendido: "<p><strong>Criterio práctico:</strong> indexa columnas usadas con frecuencia en filtros, joins y ordenamientos. Evita indexar todo: en tablas con muchas escrituras o columnas con pocos valores distintos (como un booleano), suele no valer la pena.</p>"
      },
      {
        subtitulo: "8. Álgebra relacional: definición y operadores de conjuntos",
        descripcion: "El álgebra relacional es un lenguaje formal y procedimental con el que se consultan relaciones: cada operación recibe una o dos relaciones y devuelve otra relación, por lo que se pueden encadenar. Es la base teórica de SQL y de cómo el optimizador de un motor planea una consulta. Los operadores de conjuntos vienen de la teoría de conjuntos y, salvo el producto cartesiano, requieren que las relaciones sean compatibles en unión: mismo grado y dominios equivalentes en cada atributo.",
        tablas: [
          {
            encabezados: ["Operador", "Símbolo", "Resultado", "En SQL"],
            filas: [
              ["Unión", "R ∪ S", "Tuplas que están en R, en S o en ambas (sin duplicados)", "UNION (UNION ALL conserva duplicados)"],
              ["Intersección", "R ∩ S", "Tuplas que están en R y también en S", "INTERSECT"],
              ["Diferencia", "R − S", "Tuplas de R que no están en S", "EXCEPT (MINUS en Oracle)"],
              ["Producto cartesiano", "R × S", "Todas las combinaciones de una tupla de R con una de S", "CROSS JOIN"]
            ]
          }
        ],
        codigo: [
          {
            lenguaje: "sql",
            contenido: `-- Clientes que compraron en 2025 o en 2026 (unión)
SELECT id_cliente FROM compras_2025
UNION
SELECT id_cliente FROM compras_2026;

-- Clientes que compraron en 2025 pero NO en 2026 (diferencia)
SELECT id_cliente FROM compras_2025
EXCEPT
SELECT id_cliente FROM compras_2026;`
          }
        ]
      },
      {
        subtitulo: "9. Álgebra relacional: operadores relacionales",
        descripcion: "Son los operadores propios del modelo relacional. Los más usados son la selección (filtrar filas), la proyección (elegir columnas) y la reunión o join (combinar relaciones relacionadas). El renombrado y la división completan el conjunto.",
        tablas: [
          {
            encabezados: ["Operador", "Símbolo", "Qué hace", "En SQL"],
            filas: [
              ["Selección", "σ condición (R)", "Filtra las tuplas que cumplen una condición", "WHERE"],
              ["Proyección", "π atributos (R)", "Conserva solo ciertas columnas y elimina duplicados", "SELECT columnas (DISTINCT para quitar duplicados)"],
              ["Reunión (join)", "R ⋈ S", "Combina tuplas de R y S que cumplen una condición de relación (natural, theta, equijoin)", "JOIN ... ON"],
              ["Renombrar", "ρ nuevo (R)", "Cambia el nombre de una relación o atributo", "AS"],
              ["División", "R ÷ S", "Tuplas de R asociadas con todas las tuplas de S (consultas de tipo 'para todo')", "No existe directa; se resuelve con NOT EXISTS o agrupaciones"]
            ]
          }
        ],
        codigo: [
          {
            lenguaje: "text",
            contenido: `-- Álgebra relacional:
π nombre, total ( σ total > 1000 ( clientes ⋈ pedidos ) )

-- Equivalente en SQL:
SELECT c.nombre, p.total
FROM clientes c
JOIN pedidos p ON p.id_cliente = c.id_cliente
WHERE p.total > 1000;`
          }
        ]
      },
      {
        subtitulo: "10. Reglas de Codd",
        descripcion: "En 1985 Codd publicó 12 reglas (más una regla 0) para saber si un sistema gestor es verdaderamente relacional. Ningún motor comercial las cumple al cien por ciento, pero sirven como referencia de qué se espera de un SGBD relacional.",
        tablas: [
          {
            encabezados: ["N.º", "Regla", "Idea"],
            filas: [
              ["0", "Fundamento", "El sistema debe gestionar la base de datos usando solo capacidades relacionales."],
              ["1", "Información", "Toda la información se representa de una sola forma: valores en tablas."],
              ["2", "Acceso garantizado", "Todo dato es accesible con nombre de tabla, valor de llave primaria y nombre de columna."],
              ["3", "Tratamiento sistemático de nulos", "El NULL se maneja de manera uniforme, distinto de cero o vacío."],
              ["4", "Catálogo dinámico en línea", "Los metadatos se guardan como tablas y se consultan con el mismo lenguaje."],
              ["5", "Sublenguaje de datos completo", "Existe un lenguaje (SQL) para definir datos, vistas, manipular, restricciones, permisos y transacciones."],
              ["6", "Actualización de vistas", "Las vistas que teóricamente se pueden actualizar deben poder actualizarse."],
              ["7", "Operaciones de alto nivel", "Insertar, actualizar y borrar funcionan sobre conjuntos de filas, no solo de una en una."],
              ["8", "Independencia física", "Cambiar el almacenamiento no afecta a las aplicaciones."],
              ["9", "Independencia lógica", "Cambiar la estructura lógica no obliga a modificar las aplicaciones."],
              ["10", "Independencia de integridad", "Las restricciones se definen en el catálogo, no dentro de las aplicaciones."],
              ["11", "Independencia de distribución", "Los usuarios no notan si los datos están en uno o en varios sitios."],
              ["12", "No subversión", "Ningún acceso de bajo nivel puede saltarse las reglas de integridad."]
            ]
          }
        ],
        contenidoExtendido: "<p><strong>Conexión con otros temas:</strong> las reglas 8 y 9 son las independencias física y lógica vistas en la introducción, y la regla 11 es justo la idea que da pie a las bases de datos distribuidas.</p>"
      }
    ]
  }
);