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
    id: "sql-practica",
    titulo: "SQL: definir, modificar y consultar datos",
    orden: 40,
    descripcion: "SQL en la práctica: cómo crear y modificar estructuras (DDL), insertar y actualizar datos (DML), consultarlos con filtros, joins, grupos y subconsultas, y cómo encapsular lógica con vistas y procedimientos almacenados. Los ejemplos usan las tablas clientes y pedidos.",
    secciones: [
      {
        subtitulo: "1. DDL: CREATE, ALTER y DROP",
        descripcion: "El Data Definition Language define la estructura de la base de datos: tablas, columnas, restricciones, índices y vistas. CREATE crea objetos, ALTER los modifica y DROP los elimina. TRUNCATE vacía una tabla conservando su estructura. Ojo: DROP y TRUNCATE son destructivos y normalmente no se pueden deshacer.",
        codigo: [
          {
            lenguaje: "sql",
            contenido: `-- CREATE: crear tablas
CREATE TABLE clientes (
  id_cliente INT PRIMARY KEY,
  nombre     VARCHAR(100) NOT NULL,
  correo     VARCHAR(120) UNIQUE,
  ciudad     VARCHAR(60),
  activo     BOOLEAN DEFAULT TRUE
);

CREATE TABLE pedidos (
  id_pedido    INT PRIMARY KEY,
  id_cliente   INT NOT NULL,
  fecha_pedido DATE NOT NULL,
  total        DECIMAL(10, 2) CHECK (total >= 0),
  FOREIGN KEY (id_cliente) REFERENCES clientes (id_cliente)
);

-- ALTER: modificar la estructura
ALTER TABLE clientes ADD COLUMN telefono VARCHAR(20);
ALTER TABLE clientes DROP COLUMN telefono;
ALTER TABLE clientes RENAME COLUMN ciudad TO municipio;   -- sintaxis estándar / PostgreSQL

-- DROP y TRUNCATE
TRUNCATE TABLE pedidos;            -- borra todas las filas, conserva la tabla
DROP TABLE IF EXISTS pedidos;      -- elimina la tabla completa`
          }
        ],
        contenidoExtendido: "<p><strong>Nota:</strong> para cambiar el tipo de una columna la sintaxis varía: en MySQL es <code>ALTER TABLE t MODIFY COLUMN c tipo</code> y en PostgreSQL <code>ALTER TABLE t ALTER COLUMN c TYPE tipo</code>.</p>"
      },
      {
        subtitulo: "2. DML: INSERT, UPDATE y DELETE",
        descripcion: "El Data Manipulation Language cambia el contenido de las tablas. INSERT agrega filas, UPDATE modifica las existentes y DELETE las borra. En UPDATE y DELETE, la cláusula WHERE decide qué filas se afectan: si la olvidas, se afectan todas.",
        codigo: [
          {
            lenguaje: "sql",
            contenido: `-- INSERT
INSERT INTO clientes (id_cliente, nombre, correo, ciudad)
VALUES (1, 'Ana López', 'ana@correo.com', 'Querétaro');

INSERT INTO clientes (id_cliente, nombre, correo, ciudad) VALUES
  (2, 'Luis Pérez',  'luis@correo.com',  'Monterrey'),
  (3, 'Marta Ruiz',  'marta@correo.com', 'Querétaro');

-- INSERT desde otra consulta
INSERT INTO clientes_respaldo SELECT * FROM clientes WHERE activo = TRUE;

-- UPDATE
UPDATE clientes SET ciudad = 'CDMX' WHERE id_cliente = 2;

-- DELETE
DELETE FROM pedidos WHERE fecha_pedido < '2020-01-01';

-- ⚠️ Sin WHERE se afecta toda la tabla
-- UPDATE clientes SET activo = FALSE;`
          }
        ],
        contenidoExtendido: "<p><strong>Tip de seguridad:</strong> antes de un UPDATE o DELETE, prueba el mismo WHERE con un SELECT y revisa cuántas filas devuelve. Si puedes, ejecútalo dentro de una transacción (BEGIN ... ROLLBACK/COMMIT).</p>"
      },
      {
        subtitulo: "3. Consultas con SELECT y su orden de ejecución",
        descripcion: "SELECT recupera datos. Se escribe en un orden, pero el motor lo evalúa en otro, y entenderlo explica por qué, por ejemplo, un alias definido en el SELECT no se puede usar en el WHERE.",
        tablas: [
          {
            encabezados: ["Orden de escritura", "Orden lógico de ejecución", "Función"],
            filas: [
              ["SELECT", "5.º", "Elige las columnas y calcula expresiones"],
              ["FROM / JOIN", "1.º", "Define de qué tablas se leen los datos"],
              ["WHERE", "2.º", "Filtra filas individuales"],
              ["GROUP BY", "3.º", "Agrupa filas"],
              ["HAVING", "4.º", "Filtra grupos"],
              ["ORDER BY", "6.º", "Ordena el resultado"],
              ["LIMIT", "7.º", "Limita el número de filas (en SQL Server: TOP)"]
            ]
          }
        ],
        codigo: [
          {
            lenguaje: "sql",
            contenido: `SELECT nombre, ciudad           -- columnas
FROM clientes
WHERE activo = TRUE
ORDER BY nombre ASC
LIMIT 10;

SELECT DISTINCT ciudad FROM clientes;                 -- valores sin repetir
SELECT nombre AS cliente, total * 1.16 AS total_iva   -- alias y expresiones
FROM pedidos;`
          }
        ]
      },
      {
        subtitulo: "4. Criterios de selección (WHERE)",
        descripcion: "La cláusula WHERE combina condiciones con operadores de comparación y lógicos para decidir qué filas entran al resultado.",
        tablas: [
          {
            encabezados: ["Operador", "Uso", "Ejemplo"],
            filas: [
              ["=, <>, <, >, <=, >=", "Comparaciones", "total >= 1000"],
              ["AND, OR, NOT", "Combinar condiciones (AND se evalúa antes que OR; usa paréntesis)", "ciudad = 'Querétaro' AND activo = TRUE"],
              ["BETWEEN", "Rango inclusivo", "fecha_pedido BETWEEN '2026-01-01' AND '2026-12-31'"],
              ["IN", "Pertenece a una lista", "ciudad IN ('Querétaro', 'CDMX')"],
              ["LIKE", "Patrones de texto (% cualquier cadena, _ un carácter)", "nombre LIKE 'A%'"],
              ["IS NULL / IS NOT NULL", "Valores nulos", "telefono IS NULL"]
            ]
          }
        ],
        codigo: [
          {
            lenguaje: "sql",
            contenido: `SELECT *
FROM pedidos
WHERE total BETWEEN 500 AND 2000
  AND fecha_pedido >= '2026-01-01'
  AND id_cliente IN (1, 3);`
          }
        ]
      },
      {
        subtitulo: "5. Combinar tablas: JOIN",
        descripcion: "Los joins unen filas de varias tablas a partir de una condición, normalmente la relación entre llave primaria y llave foránea. Es la implementación en SQL del operador de reunión del álgebra relacional.",
        tablas: [
          {
            encabezados: ["Tipo", "Devuelve"],
            filas: [
              ["INNER JOIN", "Solo las filas que tienen coincidencia en ambas tablas."],
              ["LEFT JOIN", "Todas las filas de la tabla izquierda, con NULL donde no hay coincidencia a la derecha."],
              ["RIGHT JOIN", "Todas las filas de la tabla derecha, con NULL donde no hay coincidencia a la izquierda."],
              ["FULL JOIN", "Todas las filas de ambas tablas (no existe en MySQL)."],
              ["CROSS JOIN", "Producto cartesiano: todas las combinaciones."]
            ]
          }
        ],
        codigo: [
          {
            lenguaje: "sql",
            contenido: `-- Pedidos con el nombre del cliente
SELECT c.nombre, p.id_pedido, p.total
FROM clientes c
INNER JOIN pedidos p ON p.id_cliente = c.id_cliente;

-- Clientes que NUNCA han hecho un pedido
SELECT c.nombre
FROM clientes c
LEFT JOIN pedidos p ON p.id_cliente = c.id_cliente
WHERE p.id_pedido IS NULL;`
          }
        ]
      },
      {
        subtitulo: "6. Grupos: GROUP BY, agregaciones y HAVING",
        descripcion: "GROUP BY agrupa las filas que comparten valor en una o varias columnas, y las funciones de agregación resumen cada grupo. WHERE filtra filas antes de agrupar; HAVING filtra los grupos ya calculados. Toda columna del SELECT que no sea una agregación debe estar en el GROUP BY.",
        tablas: [
          {
            encabezados: ["Función", "Qué calcula"],
            filas: [
              ["COUNT(*)", "Número de filas (COUNT(columna) ignora los NULL)"],
              ["SUM(col)", "Suma"],
              ["AVG(col)", "Promedio"],
              ["MIN(col) / MAX(col)", "Mínimo y máximo"]
            ]
          }
        ],
        codigo: [
          {
            lenguaje: "sql",
            contenido: `-- Pedidos y monto total por cliente, solo clientes con más de 3 pedidos
SELECT c.nombre,
       COUNT(p.id_pedido) AS num_pedidos,
       SUM(p.total)       AS monto_total
FROM clientes c
JOIN pedidos p ON p.id_cliente = c.id_cliente
WHERE p.fecha_pedido >= '2026-01-01'   -- filtra filas ANTES de agrupar
GROUP BY c.nombre
HAVING COUNT(p.id_pedido) > 3          -- filtra grupos DESPUÉS de agrupar
ORDER BY monto_total DESC;`
          }
        ]
      },
      {
        subtitulo: "7. Subconsultas",
        descripcion: "Una subconsulta es un SELECT dentro de otra consulta. Puede devolver un solo valor (escalar), una lista de valores o una tabla completa, y puede usarse en WHERE, en FROM o en SELECT. Si la subconsulta depende de la fila de la consulta externa se llama correlacionada y se ejecuta una vez por fila (puede ser más lenta). Muchas subconsultas se pueden reescribir con JOIN o con CTE (WITH), que suelen ser más legibles.",
        codigo: [
          {
            lenguaje: "sql",
            contenido: `-- Escalar: pedidos por encima del promedio
SELECT * FROM pedidos
WHERE total > (SELECT AVG(total) FROM pedidos);

-- De lista (IN): clientes que han hecho algún pedido
SELECT nombre FROM clientes
WHERE id_cliente IN (SELECT id_cliente FROM pedidos);

-- Correlacionada con EXISTS
SELECT nombre FROM clientes c
WHERE EXISTS (SELECT 1 FROM pedidos p WHERE p.id_cliente = c.id_cliente);

-- En FROM (tabla derivada)
SELECT ciudad, AVG(monto_total) AS promedio
FROM (
  SELECT c.ciudad, SUM(p.total) AS monto_total
  FROM clientes c JOIN pedidos p ON p.id_cliente = c.id_cliente
  GROUP BY c.id_cliente, c.ciudad
) AS por_cliente
GROUP BY ciudad;`
          }
        ],
        contenidoExtendido: "<p><strong>Cuidado con NOT IN:</strong> si la subconsulta devuelve algún NULL, <code>NOT IN</code> no devuelve ninguna fila. Es más seguro usar <code>NOT EXISTS</code>.</p>"
      },
      {
        subtitulo: "8. Vistas",
        descripcion: "Una vista es una consulta guardada con nombre que se usa como si fuera una tabla; no almacena datos propios, sino que ejecuta su consulta cada vez que se usa. Sirven para simplificar consultas complejas, reutilizar lógica, ocultar columnas sensibles (seguridad) y mantener la independencia lógica, porque las aplicaciones consultan la vista aunque cambie la estructura de abajo.",
        codigo: [
          {
            lenguaje: "sql",
            contenido: `CREATE VIEW v_resumen_clientes AS
SELECT c.id_cliente, c.nombre,
       COUNT(p.id_pedido)       AS num_pedidos,
       COALESCE(SUM(p.total), 0) AS monto_total
FROM clientes c
LEFT JOIN pedidos p ON p.id_cliente = c.id_cliente
GROUP BY c.id_cliente, c.nombre;

SELECT * FROM v_resumen_clientes WHERE monto_total > 5000;

DROP VIEW v_resumen_clientes;

-- PostgreSQL: vista materializada (guarda el resultado físicamente)
CREATE MATERIALIZED VIEW mv_ventas_mensuales AS
SELECT DATE_TRUNC('month', fecha_pedido) AS mes, SUM(total) AS ventas
FROM pedidos GROUP BY 1;

REFRESH MATERIALIZED VIEW mv_ventas_mensuales;`
          }
        ],
        contenidoExtendido: "<p><strong>Limitaciones:</strong> las vistas con joins, agrupaciones o DISTINCT normalmente no se pueden actualizar con INSERT/UPDATE/DELETE. Las vistas normales no aceleran las consultas; las materializadas sí, a cambio de tener que refrescarlas.</p>"
      },
      {
        subtitulo: "9. Procedimientos almacenados",
        descripcion: "Un procedimiento almacenado es un bloque de código SQL (con variables, condicionales y ciclos) guardado en el servidor, que se ejecuta con una llamada (CALL) y puede recibir parámetros. Ventajas: reutilización, menos tráfico entre aplicación y servidor, y control de permisos (se puede dar acceso al procedimiento sin dar acceso a las tablas). Desventajas: la lógica queda dentro de la base, es más difícil de versionar y probar, y la sintaxis cambia mucho entre motores.",
        codigo: [
          {
            lenguaje: "sql",
            contenido: `-- MySQL
DELIMITER //
CREATE PROCEDURE sp_pedidos_cliente(IN p_id_cliente INT)
BEGIN
  SELECT id_pedido, fecha_pedido, total
  FROM pedidos
  WHERE id_cliente = p_id_cliente;
END //
DELIMITER ;

CALL sp_pedidos_cliente(1);

-- PostgreSQL
CREATE PROCEDURE registrar_pedido(p_id_pedido INT, p_id_cliente INT, p_total NUMERIC)
LANGUAGE plpgsql
AS $$
BEGIN
  INSERT INTO pedidos (id_pedido, id_cliente, fecha_pedido, total)
  VALUES (p_id_pedido, p_id_cliente, CURRENT_DATE, p_total);
END;
$$;

CALL registrar_pedido(101, 1, 1500);`
          }
        ],
        contenidoExtendido: "<p><strong>Relacionado:</strong> las <em>funciones</em> definidas por el usuario devuelven un valor y se usan dentro de consultas; los <em>triggers</em> se ejecutan automáticamente ante un INSERT, UPDATE o DELETE. Vale la pena estudiarlos como siguiente paso.</p>"
      }
    ]
  }
);